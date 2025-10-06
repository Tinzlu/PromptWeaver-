'use strict';

Page({
  data: {
    inputText: '',
    optimizedText: '',
    realtimeText: '', // 实时生成文本
    optimizeLevel: 'standard',
    optimizeDirection: 'clarity',
    isOptimizing: false,
    isRealtimeGenerating: false, // 是否正在实时生成
    optimizeTime: 0,
    engineType: 'default', // 引擎类型：default, custom
    customEngine: 'deepseek', // 自定义引擎类型
    isTouristMode: false, // 游客模式状态
    showEngineConfig: false, // 是否显示引擎配置界面

    // API配置字段
    deepseekApiKey: '',
    openaiApiKey: '',
    geminiApiKey: '',
    zhipuApiKey: '',
    siliconflowApiKey: '',
    customApiKey: '',
    customApiUrl: ''
  },

  onLoad(options) {
    
    this.handlePageShow(options);
  },

  onShow() {
    
    this.handlePageShow({});
  },

  // 处理页面显示逻辑
  handlePageShow(options) {
    const app = getApp();

    
    
    
    

    // 设置游客模式状态
    this.setData({
      isTouristMode: app.globalData.isTouristMode
    });

    // 在游客模式下强制使用默认引擎
    if (app.globalData.isTouristMode) {
      this.setData({
        engineType: 'default'
      });
    }

    // 检查快速模式参数（URL参数或全局状态）
    if (options.mode === 'quick' || app.globalData.quickOptimizeMode) {
      this.setData({
        optimizeLevel: 'light',
        optimizeDirection: 'clarity'
      });
      // 重置全局状态
      app.globalData.quickOptimizeMode = false;
    }

    // 检查模板内容（URL参数或全局状态）
    let templateText = '';
    if (options.text) {
      templateText = decodeURIComponent(options.text);
    } else if (app.globalData.templateContent) {
      templateText = app.globalData.templateContent;
      // 重置全局状态
      app.globalData.templateContent = null;
    } else {

    }

    if (templateText) {
      this.setData({
        inputText: templateText
      });
      
      // 更新全局状态：有现有内容
      app.globalData.hasExistingContent = true;
    } else {
      // 尝试从剪贴板获取内容
      this.getClipboardContent();
      // 更新全局状态：根据剪贴板内容判断
      setTimeout(() => {
        app.globalData.hasExistingContent = !!this.data.inputText.trim();
      }, 100);
    }
  },

  // 获取剪贴板内容
  getClipboardContent() {
    try {
      // 检查是否支持剪贴板API
      if (typeof wx.getClipboardData === 'function') {
        wx.getClipboardData({
          success: (res) => {
            if (res.data && res.data.trim()) {
              this.setData({
                inputText: res.data.trim().substring(0, 1000) // 限制长度
              });
            }
          },
          fail: () => {
            // 获取剪贴板失败，静默处理
          }
        });
      }
    } catch (error) {
      // 获取剪贴板内容异常，静默处理
    }
  },

  // 输入框内容变化
  onInputChange(e) {
    this.setData({
      inputText: e.detail.value
    });

    // 更新全局状态：是否有现有内容
    const app = getApp();
    app.globalData.hasExistingContent = !!e.detail.value.trim();
  },

  // 输入框获得焦点
  onInputFocus() {
    // 输入框获得焦点
  },

  // 输入框失去焦点
  onInputBlur() {
    // 输入框失去焦点
  },

  // 清空输入内容
  clearInput() {
    if (this.data.inputText) {
      this.setData({
        inputText: ''
      });

      // 更新全局状态：没有现有内容
      const app = getApp();
      app.globalData.hasExistingContent = false;

      wx.showToast({
        title: '已清空',
        icon: 'success',
        duration: 1000
      });
    }
  },

  // 设置优化级别
  setOptimizeLevel(e) {
    const level = e.currentTarget.dataset.level;
    this.setData({
      optimizeLevel: level
    });
  },

  // 设置优化方向
  setOptimizeDirection(e) {
    const direction = e.currentTarget.dataset.direction;
    this.setData({
      optimizeDirection: direction
    });
  },

  // 开始优化
  startOptimize() {
    if (!this.data.inputText.trim()) {
      wx.showToast({
        title: '请输入提示词',
        icon: 'none'
      });
      return;
    }

    if (this.data.isOptimizing) {
      return;
    }

    // 输入验证
    if (this.data.inputText.length > 1000) {
      wx.showToast({
        title: '提示词过长，请控制在1000字以内',
        icon: 'none'
      });
      return;
    }

    this.setData({
      isOptimizing: true,
      isRealtimeGenerating: true,
      optimizedText: '',
      realtimeText: ''
    });

    const startTime = Date.now();

    // 模拟AI优化过程（添加超时处理）
    const optimizeTimeout = setTimeout(() => {
      if (this.data.isOptimizing) {
        this.setData({
          isOptimizing: false,
          isRealtimeGenerating: false
        });
        wx.showToast({
          title: '优化超时，请稍后重试',
          icon: 'none'
        });
      }
    }, 15000); // 增加超时时间为15秒

    // 优化处理
    const app = getApp();

    // 根据引擎类型选择优化方式
    if (this.data.engineType === 'custom' && !app.globalData.isTouristMode) {
      // 使用自定义引擎进行优化
      this.callCustomEngineAPI(startTime, optimizeTimeout);
    } else {
      // 使用默认引擎（开发者提供的免费API）进行优化
      this.callDefaultEngineAPI(startTime, optimizeTimeout);
    }
  },

  // 优化提示词的核心算法
  optimizePrompt(text, level, direction) {
    let optimized = text;

    // 根据优化级别调整
    switch (level) {
      case 'light':
        optimized = this.lightOptimize(optimized, direction);
        break;
      case 'standard':
        optimized = this.standardOptimize(optimized, direction);
        break;
      case 'advanced':
        optimized = this.advancedOptimize(optimized, direction);
        break;
    }

    return optimized;
  },

  // 轻度优化
  lightOptimize(text, direction) {
    let result = text;

    // 基础优化
    result = result.replace(/\s+/g, ' ').trim();

    if (direction === 'clarity') {
      result = this.enhanceClarity(result);
    } else if (direction === 'creativity') {
      result = this.enhanceCreativity(result);
    } else if (direction === 'precision') {
      result = this.enhancePrecision(result);
    }

    return result;
  },

  // 标准优化
  standardOptimize(text, direction) {
    let result = text;

    // 根据方向优化
    if (direction === 'clarity') {
      result = this.enhanceClarity(result, true);
    } else if (direction === 'creativity') {
      result = this.enhanceCreativity(result, true);
    } else if (direction === 'precision') {
      result = this.enhancePrecision(result, true);
    }

    return result;
  },

  // 深度优化
  advancedOptimize(text, direction) {
    let result = text;

    // 多重优化策略
    result = this.standardOptimize(result, direction);

    // 添加专业术语
    if (direction === 'precision') {
      result = this.addProfessionalTerms(result);
    }

    // 优化句式结构
    result = this.optimizeSentenceStructure(result);

    return result;
  },

  // 增强清晰度
  enhanceClarity(text, deep = false) {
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
  },

  // 增强创意性
  enhanceCreativity(text, deep = false) {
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
  },

  // 增强精准度
  enhancePrecision(text, deep = false) {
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
  },

  // 添加专业术语
  addProfessionalTerms(text) {
    return text;
  },

  // 优化句式结构
  optimizeSentenceStructure(text) {
    return text;
  },

  // 获取级别文本
  getLevelText(level) {
    const levels = {
      'light': '轻度优化',
      'standard': '标准优化',
      'advanced': '深度优化'
    };
    return levels[level] || '标准优化';
  },

  // 获取方向文本
  getDirectionText(direction) {
    const directions = {
      'clarity': '清晰度',
      'creativity': '创意性',
      'precision': '精准度'
    };
    return directions[direction] || '清晰度';
  },

  // 复制结果
  copyResult() {
    if (!this.data.optimizedText) {
      return;
    }

    wx.setClipboardData({
      data: this.data.optimizedText,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success'
        });
      },
      fail: () => {
        wx.showToast({
          title: '复制失败',
          icon: 'none'
        });
      }
    });
  },

  // 清空结果
  clearResult() {
    if (this.data.optimizedText) {
      this.setData({
        optimizedText: '',
        optimizeTime: 0
      });
      wx.showToast({
        title: '已清空结果',
        icon: 'success',
        duration: 1000
      });
    }
  },

  // 保存结果
  saveResult() {
    if (!this.data.optimizedText) {
      return;
    }

    const success = this.saveToHistory(this.data.optimizedText);

    if (success) {
      wx.showToast({
        title: '已保存到历史记录',
        icon: 'success'
      });
    } else {
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    }
  },

  // 保存到历史记录
  saveToHistory(optimizedText) {
    try {
      const historyItem = {
        id: Date.now(),
        originalText: this.data.inputText,
        optimizedText: optimizedText,
        level: this.data.optimizeLevel,
        direction: this.data.optimizeDirection,
        time: new Date().toLocaleString(),
        success: true
      };

      let history = wx.getStorageSync('optimizeHistory') || [];
      history.unshift(historyItem);

      // 只保留最近50条记录
      if (history.length > 50) {
        history = history.slice(0, 50);
      }

      wx.setStorageSync('optimizeHistory', history);
      return true;
    } catch (error) {
      // 保存历史记录失败
      return false;
    }
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: 'Prompt优化器 - AI提示词优化工具',
      path: '/pages/optimize/optimize'
    };
  },

  // 选择引擎类型
  selectEngineType(e) {
    const engineType = e.currentTarget.dataset.engine;
    this.setData({
      engineType: engineType
    });
  },

  // 选择自定义引擎
  selectCustomEngine(e) {
    const customEngine = e.currentTarget.dataset.engine;
    this.setData({
      customEngine: customEngine
    });
  },

  // 显示引擎配置界面
  showEngineConfig() {
    // 加载已保存的配置
    this.loadEngineConfig();
    this.setData({
      showEngineConfig: true
    });
  },

  // 隐藏引擎配置界面
  hideEngineConfig() {
    this.setData({
      showEngineConfig: false
    });
  },

  // 加载引擎配置
  loadEngineConfig() {
    try {
      const app = getApp();
      const config = wx.getStorageSync('engineConfig') || {};

      this.setData({
        deepseekApiKey: config.deepseekApiKey || app.globalData.customEngines.deepseek.apiKey || '',
        openaiApiKey: config.openaiApiKey || app.globalData.customEngines.openai.apiKey || '',
        geminiApiKey: config.geminiApiKey || app.globalData.customEngines.gemini.apiKey || '',
        zhipuApiKey: config.zhipuApiKey || app.globalData.customEngines.zhipu.apiKey || '',
        siliconflowApiKey: config.siliconflowApiKey || app.globalData.customEngines.siliconflow.apiKey || '',
        customApiKey: config.customApiKey || app.globalData.customEngines.custom.apiKey || '',
        customApiUrl: config.customApiUrl || app.globalData.customEngines.custom.apiUrl || ''
      });
    } catch (error) {
      console.error('加载引擎配置失败:', error);
    }
  },

  // 保存引擎配置
  saveEngineConfig() {
    try {
      const config = {
        deepseekApiKey: this.data.deepseekApiKey,
        openaiApiKey: this.data.openaiApiKey,
        geminiApiKey: this.data.geminiApiKey,
        zhipuApiKey: this.data.zhipuApiKey,
        siliconflowApiKey: this.data.siliconflowApiKey,
        customApiKey: this.data.customApiKey,
        customApiUrl: this.data.customApiUrl
      };

      // 保存到本地存储
      wx.setStorageSync('engineConfig', config);

      // 更新全局配置
      const app = getApp();
      app.globalData.customEngines.deepseek.apiKey = this.data.deepseekApiKey;
      app.globalData.customEngines.openai.apiKey = this.data.openaiApiKey;
      app.globalData.customEngines.gemini.apiKey = this.data.geminiApiKey;
      app.globalData.customEngines.zhipu.apiKey = this.data.zhipuApiKey;
      app.globalData.customEngines.siliconflow.apiKey = this.data.siliconflowApiKey;
      app.globalData.customEngines.custom.apiKey = this.data.customApiKey;
      app.globalData.customEngines.custom.apiUrl = this.data.customApiUrl;

      wx.showToast({
        title: '配置已保存',
        icon: 'success'
      });

      this.hideEngineConfig();
    } catch (error) {
      console.error('保存引擎配置失败:', error);
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    }
  },

  // API密钥输入变化处理
  onDeepseekApiKeyChange(e) {
    this.setData({
      deepseekApiKey: e.detail.value
    });
  },

  onOpenaiApiKeyChange(e) {
    this.setData({
      openaiApiKey: e.detail.value
    });
  },

  onGeminiApiKeyChange(e) {
    this.setData({
      geminiApiKey: e.detail.value
    });
  },

  onZhipuApiKeyChange(e) {
    this.setData({
      zhipuApiKey: e.detail.value
    });
  },

  onSiliconflowApiKeyChange(e) {
    this.setData({
      siliconflowApiKey: e.detail.value
    });
  },

  onCustomApiKeyChange(e) {
    this.setData({
      customApiKey: e.detail.value
    });
  },

  onCustomApiUrlChange(e) {
    this.setData({
      customApiUrl: e.detail.value
    });
  },

  // 调用默认引擎API进行优化
  callDefaultEngineAPI(startTime, optimizeTimeout) {
    const app = getApp();
    const defaultEngine = app.globalData.defaultEngine;

    // 使用开发者提供的免费API
    const optimizationPrompt = this.buildOptimizationPrompt(
      this.data.inputText,
      this.data.optimizeLevel,
      this.data.optimizeDirection
    );

    // 构建请求头
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${defaultEngine.apiKey}`
    };

    // 构建请求数据
    const requestData = {
      model: defaultEngine.model,
      messages: [
        {
          role: 'system',
          content: '你是一个专业的提示词优化专家，请根据用户的要求优化提示词。'
        },
        {
          role: 'user',
          content: optimizationPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    };

    

    wx.request({
      url: defaultEngine.apiUrl,
      method: 'POST',
      header: headers,
      data: requestData,
      success: (res) => {
        clearTimeout(optimizeTimeout);

        let optimizedText = '';

        if (res.statusCode === 200) {
          if (res.data.choices && res.data.choices.length > 0) {
            optimizedText = res.data.choices[0].message.content.trim();
          }

          if (optimizedText) {
            const endTime = Date.now();
            const optimizeTime = ((endTime - startTime) / 1000).toFixed(1);

            // 立即开始实时生成效果，隐藏加载状态
            this.startRealtimeGeneration(optimizedText, optimizeTime);
          } else {
            throw new Error('API返回数据格式错误');
          }
        } else {
          // 提供更详细的错误信息
          let errorMessage = `API返回状态码: ${res.statusCode}`;
          if (res.statusCode === 401) {
            errorMessage = '默认引擎API认证失败\n\n💡 建议：\n1. 这是开发者提供的免费API\n2. 请联系开发者检查API状态';
          } else if (res.statusCode === 429) {
            errorMessage = '请求频率过高，请稍后重试';
          } else if (res.statusCode === 403) {
            errorMessage = 'API权限不足，请联系开发者检查API权限';
          } else if (res.statusCode >= 500) {
            errorMessage = '服务器内部错误，请稍后重试';
          }
          throw new Error(errorMessage);
        }
      },
      fail: (error) => {
        clearTimeout(optimizeTimeout);
        this.setData({
          isOptimizing: false,
          isRealtimeGenerating: false
        });

        console.error('API调用失败:', error);

        // 处理API错误
        this.handleAPIError(error);
      }
    });
  },

  // 调用自定义引擎API进行优化
  callCustomEngineAPI(startTime, optimizeTimeout) {
    const app = getApp();
    const engineType = this.data.customEngine;
    const engineConfig = app.globalData.customEngines[engineType];

    // 调试信息：显示API配置状态
    // API密钥安全检查
    if (!engineConfig.apiKey || engineConfig.apiKey.trim() === '') {
      wx.showModal({
        title: '功能提示',
        content: `请先配置${engineConfig.name}的API密钥`,
        showCancel: false
      });
      this.setData({ isOptimizing: false });
      clearTimeout(optimizeTimeout);

      return;
    }

    // OpenAI API密钥格式验证
    if (engineType === 'openai') {
      if (!engineConfig.apiKey.startsWith('sk-')) {
        wx.showModal({
          title: 'API密钥格式错误',
          content: 'OpenAI API密钥应以"sk-"开头，请检查密钥格式是否正确',
          showCancel: false
        });
        this.setData({ isOptimizing: false });
        clearTimeout(optimizeTimeout);
        this.fallbackToLocalOptimization(startTime);
        return;
      }
    }

    // 根据优化级别和方向构建提示
    const optimizationPrompt = this.buildOptimizationPrompt(
      this.data.inputText,
      this.data.optimizeLevel,
      this.data.optimizeDirection
    );

    // 构建请求头
    let headers = {
      'Content-Type': 'application/json'
    };

    // 根据不同引擎设置认证头
    if (engineType === 'gemini') {
      headers['Authorization'] = `Bearer ${engineConfig.apiKey}`;
    } else if (engineType === 'zhipu') {
      headers['Authorization'] = `${engineConfig.apiKey}`;
    } else if (engineType === 'openai') {
      headers['Authorization'] = `Bearer ${engineConfig.apiKey}`;
    } else {
      headers['Authorization'] = `Bearer ${engineConfig.apiKey}`;
    }

    // 构建请求数据
    let requestData = {};
    if (engineType === 'gemini') {
      // Gemini API 格式
      requestData = {
        contents: [
          {
            parts: [
              {
                text: optimizationPrompt
              }
            ]
          }
        ]
      };
    } else {
      // OpenAI 兼容格式
      requestData = {
        model: engineConfig.model,
        messages: [
          {
            role: 'system',
            content: '你是一个专业的提示词优化专家，请根据用户的要求优化提示词。'
          },
          {
            role: 'user',
            content: optimizationPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      };
    }

    // 调试信息：显示API请求详情

    wx.request({
      url: engineConfig.apiUrl,
      method: 'POST',
      header: headers,
      data: requestData,
      success: (res) => {
        clearTimeout(optimizeTimeout);

        let optimizedText = '';

        if (res.statusCode === 200) {
          if (engineType === 'gemini') {
            // Gemini API 响应格式
            if (res.data.candidates && res.data.candidates.length > 0) {
              optimizedText = res.data.candidates[0].content.parts[0].text.trim();
            }
          } else {
            // OpenAI 兼容格式
            if (res.data.choices && res.data.choices.length > 0) {
              optimizedText = res.data.choices[0].message.content.trim();
            }
          }

          if (optimizedText) {
            const endTime = Date.now();
            const optimizeTime = ((endTime - startTime) / 1000).toFixed(1);

            // 开始实时生成效果
            this.startRealtimeGeneration(optimizedText, optimizeTime);
          } else {
            throw new Error('API返回数据格式错误');
          }
        } else {
          // 提供更详细的错误信息
          
          let errorMessage = `API返回状态码: ${res.statusCode}`;

          // 显示API返回的错误详情
          if (res.data && res.data.error) {
            errorMessage += `\n错误详情: ${JSON.stringify(res.data.error)}`;
          }

          if (res.statusCode === 401) {
            if (engineType === 'openai') {
              errorMessage = `${engineConfig.name} API认证失败，请检查：\n1. API密钥是否正确\n2. API密钥是否有效\n3. API密钥是否有足够的权限\n4. 是否使用了正确的API端点\n5. 账户余额是否充足\n\n💡 建议：可切换使用默认引擎（免费DeepSeek API）`;
            } else {
              errorMessage = `${engineConfig.name} API认证失败，请检查API密钥是否正确且有效`;
            }
          } else if (res.statusCode === 429) {
            errorMessage = '请求频率过高，请稍后重试';
          } else if (res.statusCode === 403) {
            errorMessage = `${engineConfig.name} API权限不足，请检查API密钥权限`;
          } else if (res.statusCode >= 500) {
            errorMessage = '服务器内部错误，请稍后重试';
          }
          throw new Error(errorMessage);
        }
      },
      fail: (error) => {
        clearTimeout(optimizeTimeout);
        this.setData({
          isOptimizing: false,
          isRealtimeGenerating: false
        });

        console.error('API调用失败:', error);

        // 处理API错误
        this.handleAPIError(error);
      }
    });
  },

  // 构建优化提示
  buildOptimizationPrompt(text, level, direction) {
    const levelMap = {
      'light': '轻度',
      'standard': '标准',
      'advanced': '深度'
    };

    const directionMap = {
      'clarity': '清晰度',
      'creativity': '创意性',
      'conciseness': '简洁性',
      'professional': '专业性'
    };

    return `请对以下提示词进行${levelMap[level] || '标准'}优化，重点提升${directionMap[direction] || '清晰度'}：\n\n"${text}"\n\n要求：\n1. 保持原意不变\n2. 优化语言表达\n3. 提升提示词质量\n4. 返回优化后的完整提示词`;
  },


  // API错误处理
  handleAPIError(error) {
    let title = '服务异常';
    let message = '服务暂时不可用，请稍后重试';

    if (error.statusCode === 401) {
      title = '认证失败';
      message = 'API认证失败\n\n💡 建议：\n1. 检查API密钥是否正确\n2. 检查网络连接是否正常\n3. 可切换使用默认引擎';
    } else if (error.statusCode === 429) {
      title = '请求过多';
      message = '请求频率过高，请稍后重试';
    } else if (error.statusCode >= 500) {
      title = '服务异常';
      message = '服务器暂时不可用，请稍后重试';
    } else if (error.errMsg && error.errMsg.includes('request:fail')) {
      if (error.errMsg.includes('timeout')) {
        title = '请求超时';
        message = '网络请求超时，请检查网络连接后重试';
      } else if (error.errMsg.includes('域名')) {
        title = '开发环境限制';
        message = '开发工具域名校验限制\n\n💡 建议：\n1. 这是开发环境正常现象\n2. 正式发布后此问题将自动解决';
      } else {
        title = '网络错误';
        message = '网络连接失败，请检查网络设置后重试';
      }
    }

    // 只在非超时情况下显示错误提示（超时已在超时处理中显示）
    if (!error.errMsg || !error.errMsg.includes('timeout')) {
      wx.showModal({
        title: title,
        content: message,
        showCancel: false,
        confirmText: '知道了'
      });
    }
  },

  // 测试API连接
  testAPI() {
    const app = getApp();

    let debugInfo = '';

    if (this.data.engineType === 'default') {
      // 默认引擎信息
      const defaultEngine = app.globalData.defaultEngine;
      debugInfo = `默认引擎信息：\n`;
      debugInfo += `引擎名称: ${defaultEngine.name}\n`;
      debugInfo += `使用状态: 开发者提供的免费API\n`;
      debugInfo += `API URL: ${defaultEngine.apiUrl}\n`;
      debugInfo += `模型: ${defaultEngine.model}\n`;
    } else {
      // 自定义引擎信息
      const currentEngine = this.data.customEngine;
      const engineConfig = app.globalData.customEngines[currentEngine];
      debugInfo = `自定义引擎信息：\n`;
      debugInfo += `引擎类型: ${currentEngine}\n`;
      debugInfo += `引擎名称: ${engineConfig.name}\n`;
      debugInfo += `API密钥长度: ${engineConfig.apiKey ? engineConfig.apiKey.length : '未设置'}\n`;
      debugInfo += `API密钥前10位: ${engineConfig.apiKey ? engineConfig.apiKey.substring(0, 10) + '...' : '未设置'}\n`;
      debugInfo += `API URL: ${engineConfig.apiUrl}\n`;
      debugInfo += `模型: ${engineConfig.model}\n`;

      // 如果是OpenAI，提供额外的诊断信息
      if (currentEngine === 'openai' && engineConfig.apiKey) {
        debugInfo += `\nOpenAI诊断信息：\n`;
        debugInfo += `API密钥格式: ${engineConfig.apiKey.startsWith('sk-') ? '正确' : '错误'}\n`;
        debugInfo += `建议检查: API密钥是否有效、是否有足够的额度`;
      }
    }

    debugInfo += `\n游客模式: ${app.globalData.isTouristMode ? '是' : '否'}\n`;
    debugInfo += `当前使用: ${this.data.engineType === 'default' ? '默认引擎' : '自定义引擎'}\n`;

    wx.showModal({
      title: '引擎配置信息',
      content: debugInfo,
      showCancel: false,
      confirmText: '知道了'
    });

    // 在控制台输出详细信息
    
    
    
    if (this.data.engineType === 'default') {
      
    } else {
      
      
    }
    
  },

  // 测试OpenAI API连接
  testOpenAIAPI() {
    const app = getApp();
    const engineConfig = app.globalData.customEngines.openai;

    if (!engineConfig.apiKey) {
      wx.showModal({
        title: '测试失败',
        content: '请先配置OpenAI API密钥',
        showCancel: false
      });
      return;
    }

    // 检查API密钥格式
    if (!engineConfig.apiKey.startsWith('sk-')) {
      wx.showModal({
        title: 'API密钥格式错误',
        content: 'OpenAI API密钥应以"sk-"开头，请检查密钥格式',
        showCancel: false
      });
      return;
    }

    // 简单的测试请求
    const testRequest = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: '你是一个测试助手'
        },
        {
          role: 'user',
          content: '请回复"测试成功"'
        }
      ],
      max_tokens: 10
    };


    wx.request({
      url: engineConfig.apiUrl,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${engineConfig.apiKey}`
      },
      data: testRequest,
      success: (res) => {
        

        if (res.statusCode === 200) {
          wx.showModal({
            title: '测试成功',
            content: 'OpenAI API连接正常',
            showCancel: false
          });
        } else {
          let errorMessage = `API返回状态码: ${res.statusCode}`;

          // 提供详细的错误信息
          if (res.statusCode === 401) {
            errorMessage += '\n\n认证失败，可能原因：\n';
            errorMessage += '1. API密钥无效或已过期\n';
            errorMessage += '2. API密钥没有足够的权限\n';
            errorMessage += '3. API密钥格式不正确\n';
            errorMessage += '4. 账户余额不足\n';
            errorMessage += '\n💡 建议：可切换使用默认引擎（免费DeepSeek API）';
          } else if (res.statusCode === 429) {
            errorMessage += '\n请求频率过高，请稍后重试';
          } else if (res.statusCode === 403) {
            errorMessage += '\n权限不足，请检查API密钥权限';
          }

          wx.showModal({
            title: '测试失败',
            content: errorMessage,
            showCancel: false
          });
        }
      },
      fail: (error) => {
        console.error('OpenAI API调用失败:', error);
        wx.showModal({
          title: '测试失败',
          content: `网络错误: ${error.errMsg || '未知错误'}`,
          showCancel: false
        });
      }
    });
  },

  // 验证OpenAI API密钥
  validateOpenAIKey() {
    const app = getApp();
    const engineConfig = app.globalData.customEngines.openai;

    if (!engineConfig.apiKey) {
      wx.showModal({
        title: '验证失败',
        content: '请先配置OpenAI API密钥',
        showCancel: false
      });
      return;
    }

    // 检查基本格式
    let validationResult = '';

    if (!engineConfig.apiKey.startsWith('sk-')) {
      validationResult = '❌ API密钥格式错误：应以"sk-"开头';
    } else if (engineConfig.apiKey.length < 20) {
      validationResult = '❌ API密钥长度异常：密钥可能不完整';
    } else {
      validationResult = '✅ API密钥格式正确\n';
      validationResult += '密钥长度：' + engineConfig.apiKey.length + '字符\n';
      validationResult += '密钥前10位：' + engineConfig.apiKey.substring(0, 10) + '...\n';
      validationResult += '\n建议：\n';
      validationResult += '1. 检查密钥是否从官方平台获取\n';
      validationResult += '2. 确认密钥是否有足够的余额\n';
      validationResult += '3. 确认密钥权限设置正确';
    }

    wx.showModal({
      title: 'API密钥验证结果',
      content: validationResult,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 切换到默认引擎
  switchToDefaultEngine() {
    this.setData({
      engineType: 'default'
    });

    wx.showToast({
      title: '已切换到默认引擎',
      icon: 'success',
      duration: 2000
    });
  },

  // 实时生成效果
  startRealtimeGeneration(fullText, optimizeTime) {
    let currentIndex = 0;
    const textLength = fullText.length;
    const typingSpeed = 30; // 打字速度（毫秒/字符）

    // 清空实时文本并开始实时生成
    this.setData({
      realtimeText: '',
      isRealtimeGenerating: true
    });

    const typeWriter = () => {
      if (currentIndex < textLength) {
        // 逐字显示
        const displayText = fullText.substring(0, currentIndex + 1);
        this.setData({
          realtimeText: displayText
        });
        currentIndex++;
        setTimeout(typeWriter, typingSpeed);
      } else {
        // 生成完成
        this.setData({
          optimizedText: fullText,
          isOptimizing: false,
          isRealtimeGenerating: false,
          optimizeTime: optimizeTime
        });

        // 保存到历史记录
        this.saveToHistory(fullText);

        wx.showToast({
          title: '优化完成',
          icon: 'success'
        });
      }
    };

    // 开始打字效果
    setTimeout(() => {
      typeWriter();
    }, 500); // 延迟500ms开始，让用户有准备
  }

});