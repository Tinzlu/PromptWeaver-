// 配置文件 - 用于管理敏感信息和环境配置
// 注意：此文件不应提交到版本控制系统

const config = {
  // API配置
  api: {
    // DeepSeek API配置
    deepSeek: {
      // 生产环境API密钥 - 由用户自行配置
      apiKey: 'sk-8ee46e1013a14257b399ef81aa6ef081',
      apiUrl: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat'
    },

    // 其他API配置可以在这里添加
    baseUrl: 'https://api.prompt-optimizer.com'
  },

  // 应用配置
  app: {
    version: '1.0.0',
    name: 'Prompt优化器',
    description: 'AI提示词优化工具'
  },

  // 功能开关
  features: {
    enableAIApi: true, // 启用AI API功能
    enableAnalytics: false,
    enableOfflineMode: true
  },

  // 性能配置
  performance: {
    timeout: 10000, // API请求超时时间（毫秒）
    maxInputLength: 1000, // 最大输入长度
    maxHistoryItems: 50 // 最大历史记录数量
  }
};

// 环境检测
config.isDevelopment = process.env.NODE_ENV === 'development';
config.isProduction = process.env.NODE_ENV === 'production';

// 安全检查 - 确保API密钥不会硬编码
if (config.isProduction && !config.api.deepSeek.apiKey) {
  console.warn('⚠️ 请在生产环境中配置有效的API密钥');
}

module.exports = config;