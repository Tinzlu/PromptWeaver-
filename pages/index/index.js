'use strict';

Page({
  data: {
    stats: {
      optimizedCount: 0,
      templateCount: 0,
      successRate: 0
    },
    smartTips: []
  },

  onLoad() {
    this.loadStatistics();
    this.loadSmartTips();
  },

  onShow() {
    // 每次显示时更新统计数据
    this.loadStatistics();
    this.loadSmartTips();
  },

  // 加载统计数据
  loadStatistics() {
    try {
      // 从本地存储获取统计数据
      const history = wx.getStorageSync('optimizeHistory') || [];
      const templates = wx.getStorageSync('customTemplates') || [];

      // 计算成功率（基于实际历史记录）
      let successRate = 0;
      if (history.length > 0) {
        const successCount = history.filter(item => item.success).length;
        successRate = Math.round((successCount / history.length) * 100);
      }

      this.setData({
        stats: {
          optimizedCount: history.length,
          templateCount: templates.length,
          successRate: successRate
        }
      });
    } catch (error) {
      // 设置默认数据（没有历史记录时显示0%）
      this.setData({
        stats: {
          optimizedCount: 0,
          templateCount: 12,
          successRate: 0
        }
      });
    }
  },

  // 导航到优化页面
  navigateToOptimize() {
    
    wx.switchTab({
      url: '/pages/optimize/optimize',
      success: function(res) {
        
      },
      fail: function(error) {
        console.error('跳转失败:', error);
        wx.showToast({
          title: '跳转失败，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 导航到模板页面
  navigateToTemplates() {
    
    wx.switchTab({
      url: '/pages/templates/templates',
      success: function(res) {
        
      },
      fail: function(error) {
        console.error('跳转失败:', error);
        wx.showToast({
          title: '跳转失败，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 导航到历史页面
  navigateToHistory() {
    
    wx.switchTab({
      url: '/pages/history/history',
      success: function(res) {
        
      },
      fail: function(error) {
        console.error('跳转失败:', error);
        wx.showToast({
          title: '跳转失败，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 开始快速优化
  startQuickOptimize() {
    

    // 使用全局状态传递快速模式参数
    const app = getApp();
    app.globalData.quickOptimizeMode = true;

    wx.switchTab({
      url: '/pages/optimize/optimize',
      success: function(res) {
        
      },
      fail: function(error) {
        console.error('跳转失败:', error);
        wx.showToast({
          title: '跳转失败，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 查看教程
  viewTutorial() {
    wx.showModal({
      title: '使用教程',
      content: '1. 输入您的原始提示词\n2. 选择优化级别\n3. 点击优化按钮\n4. 查看优化结果',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: 'Prompt优化器 - AI提示词优化工具',
      path: '/pages/index/index'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: 'Prompt优化器 - 让AI提示词更精准'
    };
  },

  // 加载智能提示
  loadSmartTips() {
    const app = getApp();
    const tips = app.getSmartTips('index');
    this.setData({
      smartTips: tips
    });
  },

  // 提示操作处理
  onTipAction(e) {
    
    // 可以在这里添加特定的操作处理逻辑
  },

  // 提示关闭处理
  onTipClose(e) {
    
    // 重新加载提示，过滤已关闭的
    this.loadSmartTips();
  }
});