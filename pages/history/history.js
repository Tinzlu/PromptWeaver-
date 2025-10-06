'use strict';

Page({
  data: {
    historyList: [],
    currentFilter: 'all',
    showDetail: false,
    currentDetail: {},
    hasMore: false,
    pageSize: 10,
    currentPage: 1
  },

  onLoad() {
    this.loadHistory();
  },

  onShow() {
    // 每次显示时重新加载数据
    this.loadHistory();
  },

  // 加载历史记录
  loadHistory() {
    try {
      const allHistory = wx.getStorageSync('optimizeHistory') || [];
      let filteredHistory = this.filterHistory(allHistory, this.data.currentFilter);

      // 分页处理
      const startIndex = 0;
      const endIndex = this.data.pageSize * this.data.currentPage;
      const currentPageData = filteredHistory.slice(startIndex, endIndex);

      this.setData({
        historyList: currentPageData,
        hasMore: endIndex < filteredHistory.length
      });
    } catch (error) {
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 筛选历史记录
  filterHistory(history, filter) {
    if (filter === 'all') {
      return history;
    }
    return history.filter(item => item.level === filter);
  },

  // 设置筛选条件
  setFilter(e) {
    const filter = e.currentTarget.dataset.filter;
    this.setData({
      currentFilter: filter,
      currentPage: 1
    });
    this.loadHistory();
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore) {
      return;
    }

    this.setData({
      currentPage: this.data.currentPage + 1
    });
    this.loadHistory();
  },

  // 查看详情
  viewDetail(e) {
    const item = e.currentTarget.dataset.item;
    this.setData({
      showDetail: true,
      currentDetail: item
    });
  },

  // 隐藏详情
  hideDetail() {
    this.setData({
      showDetail: false,
      currentDetail: {}
    });
  },

  // 复制记录
  copyItem(e) {
    // 安全地调用stopPropagation，避免错误
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    const item = e.currentTarget.dataset.item;

    wx.setClipboardData({
      data: item.optimizedText,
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

  // 删除记录
  deleteItem(e) {
    // 安全地调用stopPropagation，避免错误
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          this.confirmDelete(id);
        }
      }
    });
  },

  // 确认删除
  confirmDelete(id) {
    try {
      let history = wx.getStorageSync('optimizeHistory') || [];
      history = history.filter(item => item.id !== id);
      wx.setStorageSync('optimizeHistory', history);

      // 重新加载数据
      this.loadHistory();

      wx.showToast({
        title: '删除成功',
        icon: 'success'
      });
    } catch (error) {
      wx.showToast({
        title: '删除失败',
        icon: 'none'
      });
    }
  },

  // 复用记录
  reuseItem(e) {
    // 安全地调用stopPropagation，避免错误
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }

    const item = e.currentTarget.dataset.item;

    // 跳转到优化页面并填充数据
    wx.navigateTo({
      url: `/pages/optimize/optimize?text=${encodeURIComponent(item.originalText)}&level=${item.level}&direction=${item.direction}`
    });
  },

  // 清空历史记录
  clearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          this.confirmClear();
        }
      }
    });
  },

  // 确认清空
  confirmClear() {
    try {
      wx.setStorageSync('optimizeHistory', []);
      this.setData({
        historyList: [],
        hasMore: false
      });

      wx.showToast({
        title: '清空成功',
        icon: 'success'
      });
    } catch (error) {
      wx.showToast({
        title: '清空失败',
        icon: 'none'
      });
    }
  },

  // 导出历史记录
  exportHistory() {
    if (this.data.historyList.length === 0) {
      wx.showToast({
        title: '暂无记录可导出',
        icon: 'none'
      });
      return;
    }

    try {
      const exportData = this.data.historyList.map(item => ({
        时间: item.time,
        原始提示词: item.originalText,
        优化结果: item.optimizedText,
        优化级别: this.getLevelText(item.level),
        优化方向: this.getDirectionText(item.direction)
      }));

      const exportText = JSON.stringify(exportData, null, 2);

      wx.setClipboardData({
        data: exportText,
        success: () => {
          wx.showToast({
            title: '已复制到剪贴板',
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

  // 复制详情
  copyDetail() {
    if (!this.data.currentDetail.optimizedText) {
      return;
    }

    wx.setClipboardData({
      data: this.data.currentDetail.optimizedText,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success'
        });
      }
    });
  },

  // 跳转到优化页面
  goToOptimize() {
    wx.navigateTo({
      url: '/pages/optimize/optimize'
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

  // 获取方向文本
  getDirectionText(direction) {
    const directions = {
      'clarity': '清晰度',
      'creativity': '创意性',
      'precision': '精准度'
    };
    return directions[direction] || '清晰度';
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: 'Prompt优化器 - 优化历史记录',
      path: '/pages/history/history'
    };
  }
});