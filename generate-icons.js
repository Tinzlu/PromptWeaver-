// 图标生成脚本
// 这个脚本可以生成简单的占位图标

const fs = require('fs');
const path = require('path');

// 图标配置
const icons = {
  'home': '🏠',
  'home-active': '🏠',
  'optimize': '⚡',
  'optimize-active': '⚡',
  'history': '📚',
  'history-active': '📚',
  'template': '📋',
  'template-active': '📋'
};

// 创建简单的SVG图标
function createSVGIcon(name, emoji) {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
  <rect width="40" height="40" fill="#f0f0f0" rx="8"/>
  <text x="20" y="25" text-anchor="middle" font-family="Arial" font-size="20" fill="#666666">${emoji}</text>
</svg>`;

  const filePath = path.join(__dirname, 'images', `${name}.svg`);
  fs.writeFileSync(filePath, svgContent, 'utf8');
  console.log(`✅ 生成图标: ${name}.svg`);
}

// 创建PNG占位说明
function createPlaceholderInfo() {
  const infoContent = `# 图标资源说明

## 当前状态
项目使用SVG占位图标，建议在实际部署时替换为专业设计的图标。

## 图标规格要求
- 尺寸：40x40像素
- 格式：PNG（支持透明背景）
- 颜色：与主题色协调

## 推荐图标来源
1. 阿里巴巴矢量图标库 (iconfont.cn)
2. Font Awesome
3. Material Design Icons

## 当前占位图标
- home.svg: 🏠 首页
- optimize.svg: ⚡ 优化
- history.svg: 📚 历史
- template.svg: 📋 模板
`;

  const filePath = path.join(__dirname, 'images', 'README.md');
  fs.writeFileSync(filePath, infoContent, 'utf8');
  console.log('✅ 更新图标说明文档');
}

// 主函数
function main() {
  console.log('开始生成图标资源...\n');

  // 确保images目录存在
  const imagesDir = path.join(__dirname, 'images');
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }

  // 生成所有图标
  Object.entries(icons).forEach(([name, emoji]) => {
    createSVGIcon(name, emoji);
  });

  // 创建说明文档
  createPlaceholderInfo();

  console.log('\n🎉 图标资源生成完成！');
  console.log('💡 提示：在实际项目中建议使用专业设计的图标替换这些占位图标。');
}

// 执行生成
if (require.main === module) {
  main();
}

module.exports = { createSVGIcon, createPlaceholderInfo };