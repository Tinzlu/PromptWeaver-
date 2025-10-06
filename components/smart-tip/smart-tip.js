// components/smart-tip/smart-tip.js
Component({
  properties: {
    // 提示类型：info, success, warning, suggestion
    type: {
      type: String,
      value: 'info'
    },
    // 提示内容
    content: {
      type: String,
      value: ''
    },
    // 操作按钮文本
    actionText: {
      type: String,
      value: ''
    },
    // 操作跳转链接
    actionUrl: {
      type: String,
      value: ''
    },
    // 是否显示关闭按钮
    closable: {
      type: Boolean,
      value: true
    },
    // 提示ID，用于存储关闭状态
    tipId: {
      type: String,
      value: ''
    }
  },

  data: {
    show: true
  },

  lifetimes: {
    attached() {
      this.checkTipStatus();
    }
  },

  methods: {
    // 检查提示状态（是否已关闭）
    checkTipStatus() {
      if (this.properties.tipId) {
        const closedTips = wx.getStorageSync('closedTips') || [];
        if (closedTips.includes(this.properties.tipId)) {
          this.setData({ show: false });
        }
      }
    },

    // 操作按钮点击
    onActionTap() {
      if (this.properties.actionUrl) {
        wx.navigateTo({
          url: this.properties.actionUrl
        });
      }
      this.triggerEvent('action');
    },

    // 关闭提示
    onClose() {
      if (this.properties.tipId) {
        const closedTips = wx.getStorageSync('closedTips') || [];
        if (!closedTips.includes(this.properties.tipId)) {
          closedTips.push(this.properties.tipId);
          wx.setStorageSync('closedTips', closedTips);
        }
      }

      this.setData({ show: false });
      this.triggerEvent('close');
    },

    // 显示提示
    showTip() {
      this.setData({ show: true });
    },

    // 隐藏提示
    hideTip() {
      this.setData({ show: false });
    }
  }
})