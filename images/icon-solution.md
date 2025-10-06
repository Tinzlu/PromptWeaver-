# TabBar 图标解决方案

## 问题描述
微信小程序要求tabBar图标必须是PNG格式，且文件路径需要正确配置。当前项目缺少所需的PNG图标文件。

## 解决方案

### 方案1：使用在线图标生成器（推荐）
1. 访问 https://iconify.design/ 或 https://www.flaticon.com/
2. 搜索合适的图标（如：home, optimize, history, template）
3. 下载24x24像素的PNG格式图标
4. 将图标文件保存到 `images/` 目录

### 方案2：使用图标字体
1. 使用微信小程序的icon组件
2. 修改app.json配置：
```json
{
  "pagePath": "pages/index/index",
  "text": "首页",
  "iconPath": "",
  "selectedIconPath": ""
}
```
3. 在页面中使用 `<icon>` 组件

### 方案3：创建简单的PNG图标
1. 使用任何图像编辑工具创建24x24像素的PNG图标
2. 确保图标简洁明了
3. 保存到对应的文件路径

## 所需图标文件

| 页面 | 普通图标 | 选中图标 |
|------|----------|----------|
| 首页 | `images/home.png` | `images/home-active.png` |
| 优化 | `images/optimize.png` | `images/optimize-active.png` |
| 历史 | `images/history.png` | `images/history-active.png` |
| 模板 | `images/template.png` | `images/template-active.png` |

## 恢复图标配置

当图标文件准备好后，恢复app.json中的图标配置：

```json
{
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#007AFF",
    "backgroundColor": "#ffffff",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页",
        "iconPath": "images/home.png",
        "selectedIconPath": "images/home-active.png"
      },
      {
        "pagePath": "pages/optimize/optimize",
        "text": "优化",
        "iconPath": "images/optimize.png",
        "selectedIconPath": "images/optimize-active.png"
      },
      {
        "pagePath": "pages/history/history",
        "text": "历史",
        "iconPath": "images/history.png",
        "selectedIconPath": "images/history-active.png"
      },
      {
        "pagePath": "pages/templates/templates",
        "text": "模板",
        "iconPath": "images/template.png",
        "selectedIconPath": "images/template-active.png"
      }
    ]
  }
}
```

## 当前状态
- ✅ 已移除图标配置，解决编译错误
- 📋 需要添加实际PNG图标文件
- 💡 提供了SVG图标文件作为设计参考