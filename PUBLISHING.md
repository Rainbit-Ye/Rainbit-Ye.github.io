# Markdown 发布说明

本仓库没有可恢复的 Hexo 源码或原 Hexo 构建流程。`tools/publish.py` 直接增量生成静态站点页面，不清理、复制或删除旧站内容。

## 发布 MD

把正式文章放在 `source/_posts/`，草稿放在 `source/_drafts/`：

```yaml
---
title: 文章标题
date: 2026-12-26 10:30:00
tags:
  - Unity
excerpt: 首页摘要
---
```

无 front matter 的普通 Markdown 也可以发布。无日期文件名时，首次构建使用文件 mtime 或可识别的文件名日期建立稳定 URL；后续重建从清单保留该 URL。修改正文不会改变 URL。

实际站点增量发布：

```powershell
python tools/publish.py --output .
```

发布前会规划并校验所有文章、首页、归档和图片目标；任一未知旧页面、已手改受管页面、permalink 冲突或路径越界时停止，不写任何目标，也不保存清单。脚本不会删除旧站内容。

## 隔离测试与预览

先复制完整站点到一个新、唯一的目录，不要使用固定名称，也不要删除或覆盖未知目录。测试副本应使用全新名称，然后运行：

```powershell
python tools/publish.py --output <测试副本目录>
```

预览时只监听本机且只服务测试副本：

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory <测试副本目录>
```

浏览器检查后停止该进程，不要监听 `0.0.0.0`、仓库根目录或包含 `.git` 的目录。

草稿只能预览：

```powershell
python tools/publish.py --output <测试副本目录> --draft source/_drafts/测试草稿.md
```

草稿不会进入正式首页或归档。草稿页面仅位于测试副本的 `/test/<文件名>/` 路径。

## 相对图片资源

Markdown 中相对图片（例如 `![图](images/demo.png)`）只允许解析到该文章所在目录内部。构建会把现有图片复制到文章 permalink 对应目录，并要求源图片确实存在；绝对 `/img/...` 链接保持站点根链接，不复制。含 `..`、反斜杠或越出文章目录的相对路径会停止构建。

## 手动修改与覆盖规则

`.markdown-publish-manifest.json` 记录受管文件的上次生成哈希和源文件哈希：

- 首次遇到不存在的目标：可以创建。
- 目标已存在且不在清单：未知旧页面，停止，不覆盖。
- 目标在清单中且磁盘哈希与清单一致：可重建或跳过。
- 目标已被手动修改：磁盘哈希与清单不一致，停止，不覆盖。
- 所有冲突通过后才写入，清单在写入成功后保存。
- 删除 Markdown 后不会删除旧输出，也不会删除旧首页或归档条目之外的旧内容；需要人工确认处理。

## 不公开草稿和测试产物

`.gitignore`忽略：

- `source/_drafts/`
- `_preview/`
- `_markdown-test-*/`
- `_markdown-isolation/`
- `__pycache__/`和 Python 缓存文件

这些规则只影响尚未跟踪的文件。忽略规则不会保护已经被 `git add` 或提交跟踪的草稿、测试副本或其他文件：需要用 `git rm --cached` 从索引移除，但不要删除或修改用户文件。本流程不会执行该操作。

依赖：使用已有解释器，要求已安装 `markdown-it-py` 和 `PyYAML`。缺少任一项时停止，不会安装依赖或自造解析器。
