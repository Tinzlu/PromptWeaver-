// 功能测试脚本
// 这个脚本用于验证小程序核心功能逻辑

const testCases = [
  {
    name: '轻度优化测试',
    input: '帮我写文章',
    level: 'light',
    direction: 'clarity',
    expected: '帮我写文章。'
  },
  {
    name: '标准优化测试',
    input: '写代码',
    level: 'standard',
    direction: 'precision',
    expected: '请提供精确详细的回答，写代码。需要具体的数据和事实支持。'
  },
  {
    name: '深度优化测试',
    input: '设计界面',
    level: 'advanced',
    direction: 'creativity',
    expected: '请发挥创意，设计界面。期待看到新颖独特的想法。'
  }
];

// 模拟优化函数（从optimize.js提取）
function optimizePrompt(text, level, direction) {
  let optimized = text;

  switch (level) {
    case 'light':
      optimized = lightOptimize(optimized, direction);
      break;
    case 'standard':
      optimized = standardOptimize(optimized, direction);
      break;
    case 'advanced':
      optimized = advancedOptimize(optimized, direction);
      break;
  }

  return optimized;
}

function lightOptimize(text, direction) {
  let result = text.replace(/\s+/g, ' ').trim();

  if (direction === 'clarity') {
    result = enhanceClarity(result);
  } else if (direction === 'creativity') {
    result = enhanceCreativity(result);
  } else if (direction === 'precision') {
    result = enhancePrecision(result);
  }

  return result;
}

function standardOptimize(text, direction) {
  let result = text;

  if (direction === 'clarity') {
    result = enhanceClarity(result, true);
  } else if (direction === 'creativity') {
    result = enhanceCreativity(result, true);
  } else if (direction === 'precision') {
    result = enhancePrecision(result, true);
  }

  return result;
}

function advancedOptimize(text, direction) {
  let result = standardOptimize(text, direction);
  return result;
}

function enhanceClarity(text, deep = false) {
  let result = text;

  // 确保有礼貌用语
  if (!result.includes('请') && !result.includes('帮我')) {
    result = '请' + result;
  }

  if (deep) {
    if (!result.endsWith('。')) {
      result += '。请确保回答清晰明了。';
    }
  } else {
    if (!result.endsWith('。')) {
      result += '。';
    }
  }

  return result;
}

function enhanceCreativity(text, deep = false) {
  let result = text;

  if (deep) {
    if (!result.includes('请')) {
      result = '请发挥创意，' + result;
    }
    if (!result.endsWith('。')) {
      result += '。期待看到新颖独特的想法。';
    }
  } else {
    if (!result.includes('请')) {
      result = '请创意性地' + result;
    }
  }

  return result;
}

function enhancePrecision(text, deep = false) {
  let result = text;

  if (deep) {
    if (!result.includes('请')) {
      result = '请提供精确详细的回答，' + result;
    }
    if (!result.endsWith('。')) {
      result += '。需要具体的数据和事实支持。';
    }
  } else {
    if (!result.includes('请')) {
      result = '请精确地' + result;
    }
  }

  return result;
}

// 运行测试
console.log('=== Prompt优化器功能测试 ===\n');

let passed = 0;
let failed = 0;

testCases.forEach(test => {
  const result = optimizePrompt(test.input, test.level, test.direction);
  const isPassed = result === test.expected;

  if (isPassed) {
    passed++;
    console.log(`✅ ${test.name}: 通过`);
  } else {
    failed++;
    console.log(`❌ ${test.name}: 失败`);
    console.log(`   输入: "${test.input}"`);
    console.log(`   预期: "${test.expected}"`);
    console.log(`   实际: "${result}"`);
  }
});

console.log(`\n=== 测试结果 ===`);
console.log(`通过: ${passed}/${testCases.length}`);
console.log(`失败: ${failed}/${testCases.length}`);
console.log(`成功率: ${((passed / testCases.length) * 100).toFixed(1)}%`);

if (failed === 0) {
  console.log('🎉 所有测试通过！');
} else {
  console.log('⚠️ 存在测试失败，请检查优化逻辑。');
}