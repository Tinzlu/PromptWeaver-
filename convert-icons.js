const fs = require('fs');
const { execSync } = require('child_process');

// 检查是否安装了ImageMagick
function checkImageMagick() {
  try {
    execSync('which convert', { stdio: 'ignore' });
    return true;
  } catch (error) {
    return false;
  }
}

// 使用ImageMagick转换SVG到PNG
function convertSvgToPng(svgPath, pngPath) {
  try {
    execSync(`convert -background none -resize 24x24 "${svgPath}" "${pngPath}"`);
    console.log(`✅ 转换成功: ${svgPath} -> ${pngPath}`);
    return true;
  } catch (error) {
    console.log(`❌ 转换失败: ${svgPath}`);
    return false;
  }
}

// 创建简单的PNG占位图标
function createPlaceholderPng(pngPath, color = '#999999') {
  const size = 24;
  const canvas = require('canvas').createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // 透明背景
  ctx.clearRect(0, 0, size, size);

  // 简单的圆形图标
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/3, 0, Math.PI * 2);
  ctx.fill();

  // 保存为PNG
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(pngPath, buffer);
  console.log(`✅ 创建占位图标: ${pngPath}`);
}

// 图标配置
const icons = [
  { name: 'home', color: '#999999' },
  { name: 'home-active', color: '#007AFF' },
  { name: 'optimize', color: '#999999' },
  { name: 'optimize-active', color: '#007AFF' },
  { name: 'history', color: '#999999' },
  { name: 'history-active', color: '#007AFF' },
  { name: 'template', color: '#999999' },
  { name: 'template-active', color: '#007AFF' }
];

console.log('开始创建图标文件...\n');

// 检查是否可以使用ImageMagick
const hasImageMagick = checkImageMagick();

if (hasImageMagick) {
  console.log('检测到ImageMagick，尝试转换SVG到PNG...');

  let successCount = 0;
  icons.forEach(icon => {
    const svgPath = `images/${icon.name}.svg`;
    const pngPath = `images/${icon.name}.png`;

    if (fs.existsSync(svgPath)) {
      if (convertSvgToPng(svgPath, pngPath)) {
        successCount++;
      }
    }
  });

  console.log(`\n转换完成: ${successCount}/${icons.length} 个图标`);

} else {
  console.log('未检测到ImageMagick，创建简单的PNG占位图标...');

  // 创建简单的PNG占位图标
  icons.forEach(icon => {
    const pngPath = `images/${icon.name}.png`;
    createPlaceholderPng(pngPath, icon.color);
  });

  console.log('\n所有占位图标创建完成！');
}

console.log('\n💡 提示：在实际项目中建议使用专业设计的图标替换这些占位图标。');