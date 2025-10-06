'use strict';

App({
  onLaunch() {
    // 在游客模式下，跳过可能受限的API调用
    try {
      // 检查微信版本兼容性
      this.checkVersion();

      // 初始化用户设置
      this.initUserSettings();

      // 获取系统信息
      this.getSystemInfo();
    } catch (error) {
      // 游客模式下使用默认配置
    }
  },

  onShow() {
    // 小程序显示
  },

  onHide() {
    // 小程序隐藏
  },

  onError(msg) {
    // 小程序发生错误
  },

  // 检查微信版本
  checkVersion() {
    try {
      // 使用新的API替代弃用的getSystemInfoSync
      const systemInfo = wx.getAppBaseInfo ? wx.getAppBaseInfo() : {};
      const sdkVersion = systemInfo.SDKVersion || '3.0.0';

      // 版本兼容性检查
      if (this.compareVersion(sdkVersion, '2.0.0') < 0) {
        wx.showModal({
          title: '版本提示',
          content: '当前微信版本过低，部分功能可能无法正常使用',
          showCancel: false
        });
      }
    } catch (error) {
      // 游客模式下跳过版本检查
    }
  },

  // 初始化用户设置
  initUserSettings() {
    try {
      const settings = wx.getStorageSync('userSettings');
      if (!settings) {
        const defaultSettings = {
          theme: 'light',
          language: 'zh-CN',
          autoSave: true,
          optimizeLevel: 'standard'
        };
        wx.setStorageSync('userSettings', defaultSettings);
      }
    } catch (error) {
      // 游客模式下使用默认设置
      this.globalData.userSettings = {
        theme: 'light',
        language: 'zh-CN',
        autoSave: true,
        optimizeLevel: 'standard'
      };
    }
  },

  // 获取系统信息
  getSystemInfo() {
    try {
      // 使用新的API获取设备信息
      const deviceInfo = wx.getDeviceInfo ? wx.getDeviceInfo() : {};
      const windowInfo = wx.getWindowInfo ? wx.getWindowInfo() : {};

      this.globalData.systemInfo = {
        platform: deviceInfo.platform || 'mac',
        version: windowInfo.version || '3.10.1',
        ...deviceInfo,
        ...windowInfo
      };

      // 根据设备类型调整UI
      if (deviceInfo.platform === 'ios') {
        this.globalData.isIOS = true;
      } else {
        this.globalData.isIOS = false;
      }
    } catch (error) {
      // 游客模式下使用默认系统信息
      this.globalData.systemInfo = {
        platform: 'mac',
        version: '3.10.1'
      };
      this.globalData.isIOS = false;
    }
  },

  // 版本比较工具函数
  compareVersion(v1, v2) {
    const v1Parts = v1.split('.').map(Number);
    const v2Parts = v2.split('.').map(Number);

    for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
      const part1 = v1Parts[i] || 0;
      const part2 = v2Parts[i] || 0;

      if (part1 > part2) return 1;
      if (part1 < part2) return -1;
    }

    return 0;
  },

  // 全局数据
  globalData: {
    // 用户信息
    userInfo: null,
    systemInfo: null,
    isIOS: false,

    // 用户设置
    userSettings: null,

    // API配置
    apiBaseUrl: 'https://api.prompt-optimizer.com',

    // 默认引擎配置（使用开发者提供的免费API）
    defaultEngine: {
      name: '默认引擎',
      apiKey: 'sk-8ee46e1013a14257b399ef81aa6ef081', // 由用户自行配置
      apiUrl: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat',
      type: 'default',
      fallbackUrl: 'https://api.deepseek.com/v1/chat/completions' // 备用URL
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
    isTouristMode: false,
    quickOptimizeMode: false,
    templateContent: null,
    hasExistingContent: false,

    // 会话状态管理
    session: {
      lastOptimizeResult: null,        // 最后一次优化结果
      currentTemplate: null,           // 当前使用的模板
      optimizeCount: 0,               // 本次会话优化次数
      lastVisitTime: null,            // 上次访问时间
      userBehavior: {                 // 用户行为分析
        frequentTemplateUse: false,   // 频繁使用模板
        preferQuickMode: false,       // 偏好快速模式
        optimizeHistoryReuse: false   // 历史记录复用
      }
    },

    // 功能关联状态
    featureState: {
      showHomeTips: true,             // 首页显示提示
      showTemplateSuggestions: true,  // 模板页面显示建议
      showHistoryRecommendations: true // 历史页面显示推荐
    }
  },

  // 更新会话状态
  updateSessionState(key, value) {
    if (this.globalData.session) {
      this.globalData.session[key] = value;
    }
  },

  // 分析用户行为
  analyzeUserBehavior() {
    try {
      const history = wx.getStorageSync('optimizeHistory') || [];
      const templates = wx.getStorageSync('customTemplates') || [];

      // 分析使用习惯
      const behavior = {
        frequentTemplateUse: templates.length > 5 || history.some(item => item.templateUsed),
        preferQuickMode: history.filter(item => item.mode === 'quick').length > history.length * 0.7,
        optimizeHistoryReuse: history.filter(item => item.reused).length > 0
      };

      this.globalData.session.userBehavior = behavior;
      return behavior;
    } catch (error) {
      return this.globalData.session.userBehavior;
    }
  },

  // 获取智能提示内容
  getSmartTips(page) {
    const behavior = this.analyzeUserBehavior();
    const tips = [];

    switch (page) {
      case 'index':
        if (behavior.frequentTemplateUse) {
          tips.push({
            type: 'suggestion',
            content: '您经常使用模板功能，点击快速进入模板库',
            actionText: '去模板库',
            actionUrl: '/pages/templates/templates',
            tipId: 'home_template_suggestion'
          });
        }
        if (behavior.optimizeHistoryReuse) {
          tips.push({
            type: 'info',
            content: '您有历史记录可以复用，点击查看优化历史',
            actionText: '查看历史',
            actionUrl: '/pages/history/history',
            tipId: 'home_history_suggestion'
          });
        }
        break;

      case 'templates':
        if (behavior.preferQuickMode) {
          tips.push({
            type: 'info',
            content: '检测到您偏好快速优化模式，使用模板时将自动启用快速优化',
            tipId: 'template_quick_mode_info'
          });
        }
        break;

      case 'history':
        tips.push({
          type: 'suggestion',
          content: '点击历史记录可以直接重新优化，节省输入时间',
          tipId: 'history_reuse_suggestion'
        });
        break;
    }

    return tips;
  }
});