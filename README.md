# Sketch Gallery

> Copilot 对话 HTML 草图知识库 — 用于复盘与后期查看

## 访问地址

GitHub Pages: https://sjjliqpl.github.io/sketch-gallery/

## 项目结构

```
sketch-gallery/
├── index.html          # 首页（项目卡片画廊）
├── viewer.html         # 草图查看页（iframe 嵌入）
├── data.json           # 数据源（所有项目和草图元信息）
├── assets/
│   ├── style.css       # 全局样式
│   └── main.js         # 页面逻辑
└── projects/           # 草图 HTML 文件
    └── <项目id>/
        └── <草图id>.html
```

## 添加/更新草图

在 Copilot 对话中说「**画一个草图**」或「**更新草图**」，即可通过 `sketch-save` skill 自动：

1. 保存/更新草图文件到 `projects/<项目id>/`
2. 更新 `data.json` 中的元信息

## 手动添加草图

1. 将 HTML 文件放入 `projects/<项目id>/` 目录
2. 编辑 `data.json`，在对应项目的 `sketches` 数组中添加条目：

```json
{
  "id": "sketch-id",
  "title": "草图标题",
  "file": "projects/<项目id>/sketch-id.html",
  "date": "2025-05-24",
  "summary": "草图内容摘要"
}
```

3. 提交并推送到 GitHub，Pages 自动更新
