#!/usr/bin/env python3
"""Safe incremental publisher for the existing static blog.

The publisher records a manifest of generated files and source hashes. It only
updates a page if it is still identical to the last generated page. Unknown or
hand-edited pages stop the build. Existing site content is never deleted.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import sys
from datetime import date, datetime
from pathlib import Path
from urllib.parse import unquote, urlsplit

try:
    import yaml
    from markdown_it import MarkdownIt
except ImportError as exc:
    raise SystemExit("构建停止：缺少已安装的 PyYAML 或 markdown-it-py。不会自造解析器。") from exc

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ".markdown-publish-manifest.json"
HOME_START = "<!-- MARKDOWN_POSTS_START -->"
HOME_END = "<!-- MARKDOWN_POSTS_END -->"
ARCHIVE_START = "<!-- MARKDOWN_ARCHIVE_START -->"
ARCHIVE_END = "<!-- MARKDOWN_ARCHIVE_END -->"


def stop(message: str) -> None:
    print(f"构建停止：{message}", file=sys.stderr)
    raise SystemExit(2)


def sha_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def sha_text(text: str) -> str:
    return sha_bytes(text.encode("utf-8"))


def normalized_lf(text: str) -> str:
    return text.replace("\r\n", "\n").replace("\r", "\n")


def marker_region(text: str, kind: str) -> str:
    start = HOME_START if kind == "index" else ARCHIVE_START
    end = HOME_END if kind == "index" else ARCHIVE_END
    if start not in text or end not in text:
        stop(f"受管标记缺失：{kind}")
    a = text.index(start) + len(start)
    b = text.index(end, a)
    return text[a:b]


def parse_front_matter(path: Path) -> tuple[dict, str]:
    text = read_exact(path)
    if not text.startswith("---\n"):
        return {}, text
    pieces = text.split("---\n", 2)
    if len(pieces) != 3:
        stop(f"{path} 缺少 front matter 结束分隔符")
    try:
        meta = yaml.safe_load(pieces[1]) or {}
    except yaml.YAMLError as exc:
        stop(f"{path} 的 YAML 无效：{exc}")
    if not isinstance(meta, dict):
        stop(f"{path} 的 front matter 必须是映射")
    return meta, pieces[2].lstrip("\n")


def parse_date(value: object) -> datetime:
    if isinstance(value, datetime):
        return value
    if isinstance(value, date):
        return datetime(value.year, value.month, value.day)
    if isinstance(value, str):
        for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d", "%Y/%m/%d"):
            try:
                return datetime.strptime(value, fmt)
            except ValueError:
                pass
    return None


def filename_info(path: Path) -> tuple[datetime | None, str]:
    match = re.match(r"^(\d{4})-(\d{2})-(\d{2})-(.+)$", path.stem)
    if match:
        year, month, day, slug = match.groups()
        try:
            return datetime(int(year), int(month), int(day)), slug
        except ValueError:
            stop(f"文件名中的日期无效：{path.name}")

    match = re.match(r"^(\d{4})-(\d{2})-(\d{2})-(.+)$", path.stem)
    if match:
        year, month, day, slug = match.groups()
        return datetime(int(year), int(month), int(day)), slug

    match = re.match(r"^(\d{4})(\d{2})(\d{2})-(.+)$", path.stem)
    if match:
        year, month, day, slug = match.groups()
        try:
            return datetime(int(year), int(month), int(day)), slug
        except ValueError:
            stop(f"文件名中的日期无效：{path.name}")

    return None, path.stem


def is_draft(meta: dict) -> bool:
    return meta.get("draft") is True or str(meta.get("draft", "false")).lower() in {"true", "yes", "1"}


def load_manifest(output: Path) -> dict:
    path = output / MANIFEST
    if not path.exists():
        return {"version": 1, "files": {}, "sources": {}}
    try:
        data = json.loads(read_exact(path))
    except json.JSONDecodeError as exc:
        stop(f"生成清单不是有效 JSON：{exc}")
    if not isinstance(data, dict) or data.get("version") != 1:
        stop("生成清单格式不受支持")
    data.setdefault("files", {})
    data.setdefault("sources", {})
    return data


def save_manifest(output: Path, manifest: dict) -> None:
    write_exact(output / MANIFEST, json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")


def tags(meta: dict) -> list[str]:
    value = meta.get("tags") or meta.get("tag") or []
    if isinstance(value, str):
        return [value]
    return [str(v) for v in value]


def render_markdown(text: str) -> str:
    md = MarkdownIt("commonmark", {"html": False, "typographer": True, "linkify": False})
    md.enable("table")
    result = md.render(text)

    def wrap_table(match: re.Match[str]) -> str:
        table_html = match.group(0)
        header_count = len(re.findall(r"<th(?:\\s[^>]*)?>", table_html))
        css_class = " wide-table" if header_count >= 4 else ""
        return '<div class="table-wrap"><table class="' + css_class.strip() + '">' + table_html[len("<table>"):-len("</table>")] + "</table></div>"

    result = re.sub(r"<table>.*?</table>", wrap_table, result, flags=re.DOTALL)
    return result


def load_posts(manifest: dict) -> list[dict]:
    directory = ROOT / "source" / "_posts"
    paths = sorted(directory.rglob("*.md")) if directory.exists() else []
    posts = []
    seen = set()
    source_states = manifest.setdefault("sources", {})

    for path in paths:
        meta, body = parse_front_matter(path)
        if is_draft(meta):
            continue

        source_key = path.relative_to(ROOT).as_posix()
        state = source_states.get(source_key, {})
        filename_date, filename_slug = filename_info(path)
        meta_date = parse_date(meta.get("date"))

        if isinstance(state, dict) and state.get("permalink"):
            route = str(state["permalink"])
            if state.get("date"):
                try:
                    published = datetime.strptime(str(state["date"]), "%Y-%m-%d")
                except ValueError:
                    published = meta_date or filename_date or datetime.fromtimestamp(path.stat().st_mtime)
            else:
                published = meta_date or filename_date or datetime.fromtimestamp(path.stat().st_mtime)
        else:
            published = meta_date or filename_date or datetime.fromtimestamp(path.stat().st_mtime)
            custom = meta.get("permalink")
            if custom:
                parts = [p for p in str(custom).strip("/").split("/") if p]
                if not parts:
                    stop(f"{path} 的 permalink 为空")
                route = "/" + "/".join(parts) + "/"
            else:
                slug = str(meta.get("slug") or filename_slug)
                route = f"/{published.year}/{published.month:02d}/{published.day:02d}/{slug}/"

        safe_route_parts(output_route=route)

        title = str(meta.get("title") or "")
        if not title:
            heading = re.search(r"^#{1,6}\s+(.+?)\s*$", body, re.MULTILINE)
            title = heading.group(1).strip() if heading else path.stem

        if route in seen:
            stop(f"文章 permalink 冲突：{route}")
        seen.add(route)

        source = read_exact(path)
        posts.append({"path": path, "source_key": source_key, "meta": meta, "body": body,
                      "title": title, "date": published, "permalink": route,
                      "source_sha": sha_text(source)})
    posts.sort(key=lambda post: post["date"], reverse=True)
    return posts


def page_shell(title: str, body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
<title>{html.escape(title)} · 当兵的纸兔子</title>
<link rel="stylesheet" href="/css/style-a.css?v=markdown-publish">
</head><body>
<div id="container"><div id="wrap"><header id="header"><div id="header-outer" class="outer">
<div id="header-title" class="inner"><h1 id="logo-wrap"><a href="/" id="logo">当兵的纸兔子</a></h1></div>
<div id="header-inner" class="inner"><nav id="main-nav"><a class="main-nav-link" href="/">Home</a><a class="main-nav-link" href="/archives/">Archive</a><a class="main-nav-link" href="/about/">About</a></nav></div>
</div></header><div class="outer">{body}</div>
<footer id="footer"><div class="outer"><div id="footer-info" class="inner"><p>Copyright &copy; 2026 Rainbit.</p></div></div></footer>
</div></div><script src="/js/jquery-3.4.1.min.js"></script><script src="/js/script.js"></script>
</body></html>
"""


def post_page(post: dict) -> str:
    tag_html = "".join(f'<li class="article-tag-list-item"><a href="#">{html.escape(t)}</a></li>' for t in tags(post["meta"]))
    rendered_body = post["body"]
    if not post["meta"].get("title"):
        rendered_body = re.sub(r"^#{1,6}[ \t]+[^\n]+(?:\n|$)", "", rendered_body, count=1)
    body = f"""<section id="main"><article class="article"><div class="article-inner">
<div class="article-header"><h1 itemprop="name">{html.escape(post['title'])}</h1></div>
<div class="article-meta"><span class="article-date"><time>{post['date'].strftime('%Y-%m-%d')}</time></span></div>
<div class="article-entry" itemprop="articleBody">{render_markdown(rendered_body)}</div>
<footer class="article-footer"><div class="article-tag-wrap"><ul class="article-tag-list">{tag_html}</ul></div></footer>
</div></article></section>"""
    return page_shell(post["title"], body)


def managed_write(output: Path, rel: str, content: str, source_sha: str,
                  manifest: dict, kind: str) -> bool:
    target = output / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    new_sha = sha_text(content)
    old = manifest["files"].get(rel)

    if target.exists():
        disk_sha = sha_text(read_exact(target))
        if old:
            if disk_sha != old.get("generated_sha"):
                stop(f"受管理输出已被手动修改，拒绝覆盖：{rel}")
        else:
            stop(f"目标已存在但不在生成清单中，拒绝覆盖：{rel}")
        if disk_sha == new_sha:
            manifest["sources"][rel] = source_sha
            manifest["files"][rel] = {"generated_sha": new_sha, "kind": kind, "source_sha": source_sha}
            return False

    target.write_text(content, encoding="utf-8")
    manifest["sources"][rel] = source_sha
    manifest["files"][rel] = {"generated_sha": new_sha, "kind": kind, "source_sha": source_sha}
    return True


def replace_marked(source: str, start: str, end: str, block: str, anchor: str) -> str:
    pattern = re.compile(re.escape(start) + r".*?" + re.escape(end), re.DOTALL)
    if pattern.search(source):
        return pattern.sub(start + "\n" + block + "\n" + end, source, count=1)
    if anchor not in source:
        stop(f"无法安全定位入口锚点：缺少 {anchor}")
    return source.replace(anchor, start + "\n" + block + "\n" + end + "\n" + anchor, 1)


def home_block(posts: list[dict]) -> str:
    cards = []
    for post in posts:
        excerpt = str(post["meta"].get("excerpt") or "")
        if not excerpt:
            plain = re.sub(r"[`#>*_\[\]!~-]", "", post["body"])
            excerpt = re.sub(r"\s+", " ", plain).strip()[:180]
        cards.append(f"""<article class="post"><div class="date"><b>{post['date'].day:02d}</b>{post['date'].year} / {post['date'].month:02d}</div><div>
<h3><a href="{html.escape(post['permalink'])}">{html.escape(post['title'])}</a></h3><p>{html.escape(excerpt)}</p>
<div class="tags">{''.join('<span>' + html.escape(t) + '</span>' for t in tags(post['meta']))}</div></div></article>""")
    return "\n".join(cards)


def archive_block(posts: list[dict]) -> str:
    return "".join(f'<li class="archive-article markdown-incremental"><div class="archive-article-inner"><a href="{html.escape(post["permalink"])}"><time>{post["date"].strftime("%Y-%m-%d")}</time><span class="archive-article-title">{html.escape(post["title"])}</span></a></div></li>' for post in posts)


def adopt_or_update_index(output: Path, rel: str, start: str, end: str,
                         old: str, new: str, source_sha: str,
                         manifest: dict, kind: str) -> bool:
    marker_present = start in old and end in old
    tracked = rel in manifest["files"]
    if marker_present and not tracked:
        stop(f"入口已包含生成标记但没有清单记录，拒绝覆盖：{rel}")
    if not marker_present and not tracked:
        target = output / rel
        target.write_text(new, encoding="utf-8")
        new_sha = sha_text(new)
        manifest["sources"][rel] = source_sha
        manifest["files"][rel] = {"generated_sha": new_sha, "kind": kind, "source_sha": source_sha}
        return True
    return managed_write(output, rel, new, source_sha, manifest, kind)


def update_indexes(output: Path, posts: list[dict], manifest: dict) -> list[str]:
    changed = []
    combined_sha = sha_text("|".join(p["source_sha"] for p in posts))

    home = output / "index.html"
    if home.exists():
        old = read_exact(home)
        new = replace_marked(old, HOME_START, HOME_END,
                             home_block(posts), '<section class="list">')
        rel = "index.html"
        if adopt_or_update_index(output, rel, HOME_START, HOME_END,
                                 old, new, combined_sha, manifest, "index"):
            changed.append(rel)

    archive = output / "archives" / "index.html"
    if archive.exists():
        old = read_exact(archive)
        new = replace_marked(old, ARCHIVE_START, ARCHIVE_END,
                             archive_block(posts), '<div class="archives">')
        rel = "archives/index.html"
        if adopt_or_update_index(output, rel, ARCHIVE_START, ARCHIVE_END,
                                 old, new, combined_sha, manifest, "archive"):
            changed.append(rel)
    else:
        stop("目标站缺少 archives/index.html；不会新建未知归档结构")
    return changed


def resolve_output(arg: str) -> Path:
    path = (ROOT / arg).resolve() if not Path(arg).is_absolute() else Path(arg).resolve()
    try:
        path.relative_to(ROOT)
    except ValueError:
        stop("输出目录必须位于仓库内")
    if path == ROOT:
        return path
    if path.name in {"2022", "2023", "2024", "2026", "archives", "tags", "page", "source", "tools", "css", "js", "img"}:
        stop("输出目录与受保护的旧站目录冲突")
    return path


def safe_route_parts(output_route: str) -> list[str]:
    if not output_route.startswith("/"):
        stop(f"permalink 必须以 / 开头：{output_route}")
    parts = [p for p in output_route.strip("/").split("/") if p]
    if not parts:
        stop("permalink 不能为空")
    for part in parts:
        if part in {".", ".."} or part.strip() != part:
            stop(f"permalink 包含不安全路径段：{output_route}")
        if "\\" in part or "%2e" in part.lower() or "%2f" in part.lower():
            stop(f"permalink 包含不安全字符：{output_route}")
    return parts


def plan_relative_assets(output: Path, post: dict, manifest: dict, plan: dict[str, tuple[bytes, str]]) -> None:
    source_dir = post["path"].parent
    target_dir = "/".join(safe_route_parts(post["permalink"]))
    rendered = render_markdown(post["body"])
    for match in re.finditer(r'<img[^>]+src="([^"]+)"', rendered):
        raw_src = html.unescape(match.group(1))
        parsed = urlsplit(raw_src)
        if parsed.scheme or raw_src.startswith("/") or not parsed.path:
            continue
        decoded = unquote(parsed.path)
        if "\\" in decoded:
            stop(f"相对图片路径包含反斜杠：{post['path']} -> {raw_src}")
        candidate = (source_dir / decoded).resolve()
        try:
            candidate.relative_to(source_dir.resolve())
        except ValueError:
            stop(f"相对图片路径越出文章目录：{post['path']} -> {raw_src}")
        if not candidate.is_file():
            continue

        asset_parts = [p for p in decoded.replace("\\", "/").split("/") if p not in {"", "."}]
        if any(p == ".." for p in asset_parts):
            stop(f"相对图片路径包含 ..：{post['path']} -> {raw_src}")
        rel = "/".join([target_dir] + asset_parts) + "/" if False else "/".join([target_dir] + asset_parts)
        plan[rel] = (candidate.read_bytes(), "asset")


def preflight(output: Path, manifest: dict, plan: dict[str, tuple[bytes, str]]) -> None:
    for rel, (data, kind) in plan.items():
        safe_route_parts("/" + rel)
        target = (output / Path(*rel.split("/"))).resolve()
        try:
            target.relative_to(output.resolve())
        except ValueError:
            stop(f"目标路径越出输出目录：{rel}")

        if target.exists():
            old_text = read_exact(target) if kind != "asset" else None
            old_sha = sha_text(old_text) if kind != "asset" else sha_bytes(target.read_bytes())
            entry = manifest["files"].get(rel)
            if entry:
                if kind in {"index", "archive"}:
                    current_text = read_exact(target)
                    if "marker_sha" in entry:
                        current_marker = sha_text(normalized_lf(marker_region(current_text, kind)))
                        if current_marker != entry["marker_sha"]:
                            stop(f"受管标记区域已被手动修改，拒绝覆盖：{rel}")
                    else:
                        full_matches = entry.get("generated_sha") in {
                            sha_text(current_text),
                            sha_text(normalized_lf(current_text)),
                        }
                        if not full_matches:
                            stop(f"旧清单中的整文件已变化，拒绝自动迁移或覆盖：{rel}")
                        entry["marker_sha"] = sha_text(normalized_lf(marker_region(current_text, kind)))
                else:
                    expected = entry.get("generated_sha")
                    if old_sha != expected:
                        stop(f"受管理输出已被手动修改，拒绝覆盖：{rel}")
            elif kind == "index":
                old_text = target.read_text(encoding="utf-8")
                if HOME_START in old_text or HOME_END in old_text:
                    stop(f"首页标记不完整或已存在但无清单，拒绝覆盖：{rel}")
                if '<section class="list">' not in old_text:
                    stop(f"首页缺少受控插入锚点，拒绝覆盖：{rel}")
            elif kind == "archive":
                old_text = target.read_text(encoding="utf-8")
                if ARCHIVE_START in old_text or ARCHIVE_END in old_text:
                    stop(f"归档标记不完整或已存在但无清单，拒绝覆盖：{rel}")
                if '<div class="archives">' not in old_text:
                    stop(f"归档缺少受控插入锚点，拒绝覆盖：{rel}")
            else:
                stop(f"目标已存在但不在生成清单中，拒绝覆盖：{rel}")

    for rel, entry in manifest["files"].items():
        target = (output / Path(*rel.split("/"))).resolve()
        try:
            target.relative_to(output.resolve())
        except ValueError:
            stop(f"清单路径越出输出目录：{rel}")


def apply_plan(output: Path, manifest: dict, plan: dict[str, tuple[bytes, str]], source_states: dict) -> tuple[int, int]:
    created = 0
    updated = 0
    for rel, (data, kind) in plan.items():
        target = output / Path(*rel.split("/"))
        existed = target.exists()
        target.parent.mkdir(parents=True, exist_ok=True)
        if kind == "asset":
            if not existed or target.read_bytes() != data:
                target.write_bytes(data)
                created += 0 if existed else 1
                if existed:
                    updated += 1
            new_sha = sha_bytes(data)
            manifest["files"][rel] = {"generated_sha": new_sha, "kind": "asset", "source_sha": new_sha}
            continue

        text = data.decode("utf-8")
        old_text = read_exact(target) if existed else None
        if old_text != text:
            write_exact(target, text)
            if existed:
                updated += 1
            else:
                created += 1

        new_sha = sha_text(text)
        entry = manifest["files"].get(rel, {})
        record = {"generated_sha": new_sha, "kind": kind,
                  "source_sha": entry.get("source_sha", "")}
        if kind in {"index", "archive"}:
            record["marker_sha"] = sha_text(normalized_lf(marker_region(text, kind)))
        manifest["files"][rel] = record
    return created, updated


def read_exact(path: Path) -> str:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return handle.read()


def write_exact(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as handle:
        handle.write(text)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="_preview", help="隔离站点副本目录；也可用 . 发布真实站点")
    parser.add_argument("--draft", action="append", default=[], help="仅预览草稿，不写入正式文章；可重复")
    args = parser.parse_args()
    output = resolve_output(args.output)

    if not output.exists():
        stop("增量构建要求目标目录已存在；请先创建隔离副本，不会自动覆盖或删除站点")

    manifest = load_manifest(output)
    posts = load_posts(manifest)
    plan: dict[str, tuple[bytes, str]] = {}

    for post in posts:
        rel = post["permalink"].strip("/") + "/index.html"
        safe_route_parts("/" + rel)
        plan[rel] = (post_page(post).encode("utf-8"), "post")
        plan_relative_assets(output, post, manifest, plan)

        manifest.setdefault("sources", {})[post["source_key"]] = {
            "permalink": post["permalink"],
            "date": post["date"].strftime("%Y-%m-%d"),
            "source_sha": post["source_sha"],
        }

    for draft_name in args.draft:
        draft = (ROOT / draft_name).resolve() if not Path(draft_name).is_absolute() else Path(draft_name).resolve()
        try:
            draft.relative_to(ROOT)
        except ValueError:
            stop(f"草稿必须位于仓库内：{draft_name}")
        if "_drafts" not in draft.parts:
            stop(f"草稿必须位于 source/_drafts：{draft_name}")
        if not draft.is_file():
            stop(f"草稿不存在：{draft_name}")
        meta, body = parse_front_matter(draft)
        title = str(meta.get("title") or draft.stem)
        date_from_name, slug = filename_info(draft)
        meta_date = parse_date(meta.get("date"))
        draft_post = {"path": draft, "meta": meta, "body": body, "title": title,
                      "date": meta_date or date_from_name or datetime.fromtimestamp(draft.stat().st_mtime),
                      "permalink": "/test/" + slug + "/",
                      "source_sha": sha_text(draft.read_text(encoding="utf-8"))}
        rel = draft_post["permalink"].strip("/") + "/index.html"
        safe_route_parts("/" + rel)
        plan[rel] = (post_page(draft_post).encode("utf-8"), "draft")

    home = output / "index.html"
    if home.exists():
        old = read_exact(home)
        new = replace_marked(old, HOME_START, HOME_END, home_block(posts), '<section class="list">')
        plan["index.html"] = (new.encode("utf-8"), "index")

    archive = output / "archives" / "index.html"
    if archive.exists():
        old = read_exact(archive)
        new = replace_marked(old, ARCHIVE_START, ARCHIVE_END, archive_block(posts), '<div class="archives">')
        plan["archives/index.html"] = (new.encode("utf-8"), "archive")
    else:
        stop("目标站缺少 archives/index.html；不会新建未知归档结构")

    preflight(output, manifest, plan)
    created, updated = apply_plan(output, manifest, plan, manifest.setdefault("sources", {}))
    save_manifest(output, manifest)
    print(f"增量构建完成：{output}")
    print(f"新页面/资源 {created}；更新页面/资源 {updated}；草稿预览 {len(args.draft)}")


if __name__ == "__main__":
    main()
