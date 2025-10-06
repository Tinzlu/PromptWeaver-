'use strict';

Page({
  data: {
    theme: 'light',
    autoSave: true,
    defaultLevel: 'standard',
    levelIndex: 1,
    levelOptions: [
      { label: '轻度优化', value: 'light' },
      { label: '标准优化', value: 'standard' },
      { label: '深度优化', value: 'advanced' }
    ],
    version: '1.0.0'
  },

  onLoad() {
    this.loadSettings();
  },

  // 加载设置
  loadSettings() {
    try {
      const settings = wx.getStorageSync('userSettings');
      if (settings) {
        const levelIndex = this.data.levelOptions.findIndex(opt => opt.value === settings.optimizeLevel);

        this.setData({
          theme: settings.theme || 'light',
          autoSave: settings.autoSave !== false,
          defaultLevel: settings.optimizeLevel || 'standard',
          levelIndex: levelIndex >= 0 ? levelIndex : 1
        });
      }
    } catch (error) {
      // 加载设置失败
    }
  },

  // 切换主题
  toggleTheme(e) {
    const theme = e.detail.value ? 'dark' : 'light';

    this.setData({
      theme: theme
    });

    this.saveSettings();

    wx.showToast({
      title: theme === 'dark' ? '已切换到深色模式' : '已切换到浅色模式',
      icon: 'success'
    });
  },

  // 切换自动保存
  toggleAutoSave(e) {
    const autoSave = e.detail.value;

    this.setData({
      autoSave: autoSave
    });

    this.saveSettings();

    wx.showToast({
      title: autoSave ? '已开启自动保存' : '已关闭自动保存',
      icon: 'success'
    });
  },

  // 更改默认优化级别
  changeDefaultLevel(e) {
    const index = parseInt(e.detail.value);
    const level = this.data.levelOptions[index].value;

    this.setData({
      levelIndex: index,
      defaultLevel: level
    });

    this.saveSettings();

    wx.showToast({
      title: `默认优化级别已设置为${this.getLevelText(level)}`,
      icon: 'success'
    });
  },

  // 保存设置
  saveSettings() {
    try {
      const settings = {
        theme: this.data.theme,
        autoSave: this.data.autoSave,
        optimizeLevel: this.data.defaultLevel,
        language: 'zh-CN',
        lastUpdate: new Date().toISOString()
      };

      wx.setStorageSync('userSettings', settings);
    } catch (error) {
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    }
  },

  // 清理缓存
  clearCache() {
    wx.showModal({
      title: '确认清理',
      content: '这将清除所有临时缓存数据，但不会删除您的历史记录和设置。',
      success: (res) => {
        if (res.confirm) {
          this.confirmClearCache();
        }
      }
    });
  },

  // 确认清理缓存
  confirmClearCache() {
    try {
      // 清理临时数据（这里可以根据需要清理特定key）
      const keys = wx.getStorageInfoSync().keys;
      const tempKeys = keys.filter(key => key.startsWith('temp_'));

      tempKeys.forEach(key => {
        wx.removeStorageSync(key);
      });

      wx.showToast({
        title: '缓存清理完成',
        icon: 'success'
      });
    } catch (error) {
      wx.showToast({
        title: '清理失败',
        icon: 'none'
      });
    }
  },

  // 导出数据
  exportData() {
    try {
      const history = wx.getStorageSync('optimizeHistory') || [];
      const templates = wx.getStorageSync('customTemplates') || [];

      if (history.length === 0 && templates.length === 0) {
        wx.showToast({
          title: '暂无数据可导出',
          icon: 'none'
        });
        return;
      }

      const exportData = {
        history: history,
        templates: templates,
        exportTime: new Date().toLocaleString(),
        version: this.data.version
      };

      const exportText = JSON.stringify(exportData, null, 2);

      wx.setClipboardData({
        data: exportText,
        success: () => {
          wx.showToast({
            title: '数据已复制到剪贴板',
            icon: 'success'
          });
        },
        fail: () => {
          wx.showToast({
            title: '导出失败',
            icon: 'none'
          });
        }
      });
    } catch (error) {
      wx.showToast({
        title: '导出失败',
        icon: 'none'
      });
    }
  },

  // 重置设置
  resetSettings() {
    wx.showModal({
      title: '确认重置',
      content: '这将恢复所有设置为默认值，但不会删除您的历史记录。',
      success: (res) => {
        if (res.confirm) {
          this.confirmResetSettings();
        }
      }
    });
  },

  // 确认重置设置
  confirmResetSettings() {
    try {
      const defaultSettings = {
        theme: 'light',
        autoSave: true,
        optimizeLevel: 'standard',
        language: 'zh-CN'
      };

      wx.setStorageSync('userSettings', defaultSettings);

      this.setData({
        theme: 'light',
        autoSave: true,
        defaultLevel: 'standard',
        levelIndex: 1
      });

      wx.showToast({
        title: '设置已重置',
        icon: 'success'
      });
    } catch (error) {
      wx.showToast({
        title: '重置失败',
        icon: 'none'
      });
    }
  },

  // 查看版本信息
  viewVersion() {
    wx.showModal({
      title: '版本信息',
      content: `Prompt优化器 v${this.data.version}\n\n功能特性：\n• AI提示词智能优化\n• 丰富的模板库\n• 历史记录管理\n• 个性化设置`,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 查看帮助
  viewHelp() {
    wx.showModal({
      title: '使用帮助',
      content: '1. 在优化页面输入您的提示词\n2. 选择合适的优化级别和方向\n3. 点击开始优化按钮\n4. 查看优化结果并复制使用\n5. 在模板库中可以找到常用模板',
      showCancel: false,
      confirmText: '知道了'
    });
  },

  // 联系我们
  contactUs() {
    wx.showModal({
      title: '联系我们',
      content: '如有问题或建议，请通过以下方式联系我们：\n\n邮箱：support@prompt-optimizer.com\n反馈：请在应用内提交问题反馈',
      showCancel: false,
      confirmText: '知道了'
    });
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

  // 分享功能
  onShareAppMessage() {
    return {
      title: 'Prompt优化器 - 个性化设置',
      path: '/pages/settings/settings'
    };
  }
});