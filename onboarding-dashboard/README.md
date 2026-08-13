# New Hire Studio

这是李思孝的新人工作台，包含 Hulala Home AI 场景图训练、Z Gallerie 实拍控光训练、工作记录、日报周报月报和思维树。

## 在新电脑上使用

1. 复制整个 `portfolio-site` 文件夹到新电脑。
2. 双击打开 `onboarding-dashboard/index.html`。
3. 在旧电脑点击右上角“备份数据”，得到 `sixiao-workspace-backup.json`。
4. 把备份文件带到新电脑，在工作台点击“恢复数据”。
5. 白底产品图不会写入备份。换电脑后，请在 Hulala Home 的“产品参考图”里重新选择原图。

## 继续修改工作台

工作台代码在 `onboarding-dashboard` 文件夹内：

- `index.html`：页面结构和文字
- `training.js`：提示词、产品分类、训练内容和交互
- `dashboard.js`：工作记录、报告、备份恢复
- `dashboard.css`：页面样式

项目已经放在 GitHub 仓库 `POSE-CELL/portfolio-site`。换电脑后可以从 GitHub 下载项目，修改上述文件后再提交；GitHub Pages 发布的在线作品集仍然使用同一个仓库。

## 数据说明

工作记录、训练任务、提示词收藏和提示词选择状态默认保存在当前浏览器的 `localStorage` 中。定期导出备份文件，避免清理浏览器数据后丢失记录。
