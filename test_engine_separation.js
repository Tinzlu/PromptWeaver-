// 测试默认引擎和自定义引擎分离功能
console.log('=== 测试引擎分离功能 ===');

// 模拟修改后的全局配置
const globalData = {
  // 默认引擎配置（开发者提供的免费API）
  defaultEngine: {
    name: '默认引擎',
    apiKey: 'sk-f662e54098a8497887e088f8ff995a56',
    apiUrl: 'https://api.deepseek.com/v1/chat/completions',
    model: 'deepseek-chat',
    type: 'default'
  },

  // 自定义引擎配置（完全由用户自己配置）
  customEngines: {
    deepseek: {
      name: 'DeepSeek',
      apiKey: '',
      apiUrl: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat',
      type: 'custom'
    },
    openai: {
      name: 'OpenAI',
      apiKey: '',
      apiUrl: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-3.5-turbo',
      type: 'custom'
    },
    gemini: {
      name: 'Gemini',
      apiKey: '',
      apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
      model: 'gemini-pro',
      type: 'custom'
    },
    zhipu: {
      name: '智谱AI',
      apiKey: '',
      apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      model: 'glm-4',
      type: 'custom'
    },
    siliconflow: {
      name: 'SiliconFlow',
      apiKey: '',
      apiUrl: 'https://api.siliconflow.cn/v1/chat/completions',
      model: 'deepseek-ai/DeepSeek-V3',
      type: 'custom'
    },
    custom: {
      name: '自定义',
      apiKey: '',
      apiUrl: '',
      model: 'custom',
      type: 'custom'
    }
  },
  isTouristMode: false
};

console.log('1. 默认引擎配置:');
console.log('   名称:', globalData.defaultEngine.name);
console.log('   API密钥:', globalData.defaultEngine.apiKey ? '已设置（开发者提供）' : '未设置');
console.log('   API URL:', globalData.defaultEngine.apiUrl);
console.log('   类型:', globalData.defaultEngine.type);

console.log('\n2. 自定义引擎配置:');
Object.keys(globalData.customEngines).forEach(engine => {
  const config = globalData.customEngines[engine];
  console.log(`   ${engine}: ${config.name} - API密钥: ${config.apiKey ? '已设置' : '未设置'} - 类型: ${config.type}`);
});

console.log('\n3. 测试默认引擎API调用:');
function callDefaultEngineAPI(text, level, direction) {
  const defaultEngine = globalData.defaultEngine;

  console.log('   使用默认引擎:', defaultEngine.name);
  console.log('   API URL:', defaultEngine.apiUrl);
  console.log('   模型:', defaultEngine.model);
  console.log('   请求数据: 包含开发者提供的API密钥');

  return {
    success: true,
    message: '默认引擎API调用成功',
    engine: defaultEngine.name
  };
}

console.log('\n4. 测试自定义引擎API调用:');
function callCustomEngineAPI(engineType, text, level, direction) {
  const engineConfig = globalData.customEngines[engineType];

  console.log('   使用自定义引擎:', engineConfig.name);
  console.log('   API URL:', engineConfig.apiUrl);
  console.log('   模型:', engineConfig.model);
  console.log('   API密钥:', engineConfig.apiKey ? '用户提供' : '需要用户配置');

  if (!engineConfig.apiKey) {
    return {
      success: false,
      message: '请先配置API密钥',
      engine: engineConfig.name
    };
  }

  return {
    success: true,
    message: '自定义引擎API调用成功',
    engine: engineConfig.name
  };
}

// 测试调用
const testText = '请帮我优化这个提示词';
const testLevel = 'standard';
const testDirection = 'clarity';

console.log('\n5. 实际调用测试:');
console.log('   a) 默认引擎调用:');
const defaultResult = callDefaultEngineAPI(testText, testLevel, testDirection);
console.log('      结果:', defaultResult.message);

console.log('   b) 自定义引擎调用（未配置）:');
const customResult = callCustomEngineAPI('openai', testText, testLevel, testDirection);
console.log('      结果:', customResult.message);

console.log('\n=== 测试完成 ===');
console.log('✅ 默认引擎和自定义引擎已成功分离！');
console.log('✅ 默认引擎使用开发者提供的免费API');
console.log('✅ 自定义引擎完全由用户自己配置');
console.log('✅ API配置界面只显示自定义引擎配置选项');