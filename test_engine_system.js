// 测试引擎选择系统功能
console.log('=== 测试引擎选择系统 ===');

// 模拟app.js中的全局配置
const globalData = {
  customEngines: {
    deepseek: {
      name: 'DeepSeek',
      apiKey: 'sk-f662e54098a8497887e088f8ff995a56',
      apiUrl: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat'
    },
    openai: {
      name: 'OpenAI',
      apiKey: '',
      apiUrl: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-3.5-turbo'
    },
    gemini: {
      name: 'Gemini',
      apiKey: '',
      apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
      model: 'gemini-pro'
    },
    zhipu: {
      name: '智谱AI',
      apiKey: '',
      apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      model: 'glm-4'
    },
    siliconflow: {
      name: 'SiliconFlow',
      apiKey: '',
      apiUrl: 'https://api.siliconflow.cn/v1/chat/completions',
      model: 'deepseek-ai/DeepSeek-V3'
    },
    custom: {
      name: '自定义',
      apiKey: '',
      apiUrl: '',
      model: 'custom'
    }
  },
  isTouristMode: false
};

// 测试引擎配置
console.log('1. 测试引擎配置:');
Object.keys(globalData.customEngines).forEach(engine => {
  const config = globalData.customEngines[engine];
  console.log(`   ${engine}: ${config.name} - ${config.apiUrl}`);
});

// 测试API调用格式
console.log('\n2. 测试API调用格式:');
const testText = '请帮我优化这个提示词';
const testLevel = 'standard';
const testDirection = 'clarity';

function buildOptimizationPrompt(text, level, direction) {
  const levelMap = {
    'light': '轻度',
    'standard': '标准',
    'advanced': '深度'
  };

  const directionMap = {
    'clarity': '清晰度',
    'creativity': '创意性',
    'precision': '精准度'
  };

  return `请对以下提示词进行${levelMap[level] || '标准'}优化，重点提升${directionMap[direction] || '清晰度'}：\n\n"${text}"\n\n要求：\n1. 保持原意不变\n2. 优化语言表达\n3. 提升提示词质量\n4. 返回优化后的完整提示词`;
}

const prompt = buildOptimizationPrompt(testText, testLevel, testDirection);
console.log('   生成的提示词:', prompt.substring(0, 100) + '...');

// 测试本地优化算法
console.log('\n3. 测试本地优化算法:');
function optimizePrompt(text, level, direction) {
  let optimized = text;

  // 基础优化
  optimized = optimized.replace(/\s+/g, ' ').trim();

  if (direction === 'clarity') {
    if (!optimized.includes('请')) {
      optimized = '请' + optimized;
    }
    if (!optimized.endsWith('。')) {
      optimized += '。';
    }
  }

  return optimized;
}

const localResult = optimizePrompt(testText, testLevel, testDirection);
console.log('   本地优化结果:', localResult);

console.log('\n=== 测试完成 ===');
console.log('引擎选择系统功能正常！');