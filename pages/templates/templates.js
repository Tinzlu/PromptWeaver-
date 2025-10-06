'use strict';

Page({
  data: {
    templates: [],
    filteredTemplates: [],
    searchKeyword: '',
    currentCategory: 'all',
    showTemplateDetail: false,
    currentTemplate: {}
  },

  onLoad() {
    this.loadTemplates();
  },

  // 加载模板数据
  loadTemplates() {
    const defaultTemplates = [
      {
        id: 1,
        title: '文章写作助手',
        category: 'writing',
        difficulty: 'easy',
        description: '帮助您撰写高质量的文章内容',
        content: '请帮我写一篇关于[主题]的文章，要求结构清晰、内容详实、语言流畅。文章需要包含引言、正文和结论三个部分。',
        usageTips: '将[主题]替换为您想要写作的具体主题。'
      },
      {
        id: 2,
        title: '代码调试助手',
        category: 'programming',
        difficulty: 'medium',
        description: '帮助您调试和优化代码',
        content: '请帮我分析以下[编程语言]代码的问题，并提供优化建议：[代码片段]',
        usageTips: '将[编程语言]和[代码片段]替换为具体内容。'
      },
      {
        id: 3,
        title: 'UI设计建议',
        category: 'design',
        difficulty: 'medium',
        description: '提供用户界面设计建议',
        content: '请为[产品类型]设计一个用户友好的界面，需要考虑[目标用户]的使用习惯和需求。',
        usageTips: '替换[产品类型]和[目标用户]为具体信息。'
      },
      {
        id: 4,
        title: '数据分析报告',
        category: 'analysis',
        difficulty: 'hard',
        description: '生成专业的数据分析报告',
        content: '请分析以下数据集：[数据描述]，并生成一份详细的分析报告，包含趋势分析、关键洞察和建议。',
        usageTips: '提供具体的数据集描述信息。'
      },
      {
        id: 5,
        title: '创意故事生成',
        category: 'writing',
        difficulty: 'medium',
        description: '生成富有创意的故事内容',
        content: '请创作一个关于[主题]的创意故事，要求情节引人入胜、人物形象鲜明、结局出人意料。',
        usageTips: '将[主题]替换为您想要的故事主题。'
      },
      {
        id: 6,
        title: '算法优化建议',
        category: 'programming',
        difficulty: 'hard',
        description: '提供算法性能优化建议',
        content: '请分析以下算法的复杂度，并提供优化建议：[算法描述]，当前时间复杂度为O(n^2)。',
        usageTips: '提供具体的算法描述和当前复杂度。'
      }
    ];

    // 尝试从本地存储加载用户自定义模板
    try {
      const customTemplates = wx.getStorageSync('customTemplates') || [];
      const allTemplates = [...defaultTemplates, ...customTemplates];

      this.setData({
        templates: allTemplates,
        filteredTemplates: allTemplates
      });
    } catch (error) {
      this.setData({
        templates: defaultTemplates,
        filteredTemplates: defaultTemplates
      });
    }
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
    this.filterTemplates();
  },

  // 搜索确认
  onSearchConfirm() {
    this.filterTemplates();
  },

  // 设置分类
  setCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      currentCategory: category
    });
    this.filterTemplates();
  },

  // 筛选模板
  filterTemplates() {
    const { templates, searchKeyword, currentCategory } = this.data;

    let filtered = templates;

    // 按分类筛选
    if (currentCategory !== 'all') {
      filtered = filtered.filter(template => template.category === currentCategory);
    }

    // 按关键词搜索
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(template =>
        template.title.toLowerCase().includes(keyword) ||
        template.description.toLowerCase().includes(keyword) ||
        template.content.toLowerCase().includes(keyword)
      );
    }

    this.setData({
      filteredTemplates: filtered
    });
  },

  // 根据ID查找模板
  findTemplateById(id) {
    const { templates } = this.data;
    return templates.find(template => template.id === id);
  },

  // 使用模板
  useTemplate(e) {
    // 安全地调用stopPropagation，避免错误
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    const templateId = e.currentTarget.dataset.templateId;
    const template = this.findTemplateById(templateId);

    if (!template || !template.content) {
      wx.showToast({
        title: '模板不存在',
        icon: 'none'
      });
      return;
    }

    // 检查优化页面是否有现有内容
    const app = getApp();

    // 如果有现有内容，显示确认对话框
    if (app.globalData.hasExistingContent) {
      wx.showModal({
        title: '提示',
        content: '优化页面已有提示词内容，是否覆盖？',
        confirmText: '覆盖',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            // 用户确认覆盖，重置状态
            app.globalData.hasExistingContent = false;
            // 用户确认覆盖
            this.jumpToOptimizeWithTemplate(template.content);
          }
        }
      });
    } else {
      // 直接跳转，重置状态
      app.globalData.hasExistingContent = false;
      this.jumpToOptimizeWithTemplate(template.content);
    }
  },

  // 预览模板
  previewTemplate(e) {
    // 安全地调用stopPropagation，避免错误
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    const templateId = e.currentTarget.dataset.templateId;
    const template = this.findTemplateById(templateId);

    if (!template) {
      wx.showToast({
        title: '模板不存在',
        icon: 'none'
      });
      return;
    }

    this.setData({
      showTemplateDetail: true,
      currentTemplate: template
    });
  },

  // 复制模板
  copyTemplate(e) {
    // 安全地调用stopPropagation，避免错误
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    const templateId = e.currentTarget.dataset.templateId;
    const template = this.findTemplateById(templateId);

    if (!template || !template.content) {
      wx.showToast({
        title: '模板不存在',
        icon: 'none'
      });
      return;
    }

    wx.setClipboardData({
      data: template.content,
      success: () => {
        wx.showToast({
          title: '模板已复制',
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

  // 隐藏模板详情
  hideTemplateDetail() {
    this.setData({
      showTemplateDetail: false,
      currentTemplate: {}
    });
  },

  // 复制当前模板
  copyCurrentTemplate() {
    if (!this.data.currentTemplate.content) {
      return;
    }

    wx.setClipboardData({
      data: this.data.currentTemplate.content,
      success: () => {
        wx.showToast({
          title: '模板已复制',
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

  // 跳转到优化页面并传递模板内容
  jumpToOptimizeWithTemplate(templateContent) {
    // 使用全局状态传递模板内容和快速模式参数
    const app = getApp();
    app.globalData.templateContent = templateContent;
    app.globalData.quickOptimizeMode = true;

    // 跳转到优化页面（tabBar页面使用switchTab）
    wx.switchTab({
      url: '/pages/optimize/optimize',
      success: function(res) {
        
      },
      fail: function(error) {
        console.error('模板跳转失败:', error);
        wx.showToast({
          title: '跳转失败，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 获取分类文本
  getCategoryText(category) {
    const categories = {
      'writing': '写作',
      'programming': '编程',
      'design': '设计',
      'analysis': '分析'
    };
    return categories[category] || '其他';
  },

  // 获取难度文本
  getDifficultyText(difficulty) {
    const difficulties = {
      'easy': '简单',
      'medium': '中等',
      'hard': '困难'
    };
    return difficulties[difficulty] || '中等';
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: 'Prompt优化器 - 提示词模板库',
      path: '/pages/templates/templates'
    };
  }
});