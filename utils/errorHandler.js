// 错误处理工具 - 微信小程序版本
// 提供统一的错误处理和用户提示

// 网络错误处理
function handleNetworkError(error) {
  // 根据错误类型提供不同的用户提示
  if (error.errMsg && error.errMsg.includes('timeout')) {
    return {
      title: '网络超时',
      message: '请求超时，请检查网络连接后重试',
      type: 'warning'
    };
  } else if (error.errMsg && error.errMsg.includes('fail')) {
    return {
      title: '网络异常',
      message: '网络连接异常，请检查网络设置',
      type: 'error'
    };
  } else {
    return {
      title: '网络错误',
      message: '网络请求失败，请稍后重试',
      type: 'error'
    };
  }
}

// 存储错误处理
function handleStorageError(error) {
  return {
    title: '存储失败',
    message: '数据保存失败，请检查存储空间',
    type: 'error'
  };
}

// API错误处理
function handleAPIError(error) {
  if (error.statusCode === 401) {
    return {
      title: '认证失败',
      message: 'API认证失败，请检查配置',
      type: 'error'
    };
  } else if (error.statusCode === 429) {
    return {
      title: '请求过多',
      message: '请求频率过高，请稍后重试',
      type: 'warning'
    };
  } else if (error.statusCode >= 500) {
    return {
      title: '服务异常',
      message: '服务器暂时不可用，请稍后重试',
      type: 'error'
    };
  } else {
    return {
      title: '服务异常',
      message: '服务暂时不可用，请稍后重试',
      type: 'error'
    };
  }
}

// 输入验证错误
function handleValidationError(error) {
  return {
    title: '输入错误',
    message: error.message || '输入内容不符合要求',
    type: 'warning'
  };
}

// 显示错误提示
function showError(errorInfo) {
  if (!errorInfo) return;

  const { title, message, type = 'error' } = errorInfo;

  wx.showModal({
    title: title,
    content: message,
    showCancel: false,
    confirmText: '知道了'
  });
}

// 显示轻量级提示
function showToast(message, type = 'none') {
  wx.showToast({
    title: message,
    icon: type,
    duration: 2000
  });
}

// 统一的错误处理入口
function handleError(error, context = 'general') {
  let errorInfo;

  switch (context) {
    case 'network':
      errorInfo = handleNetworkError(error);
      break;
    case 'storage':
      errorInfo = handleStorageError(error);
      break;
    case 'api':
      errorInfo = handleAPIError(error);
      break;
    case 'validation':
      errorInfo = handleValidationError(error);
      break;
    default:
      errorInfo = {
        title: '系统错误',
        message: '发生未知错误，请重试',
        type: 'error'
      };
  }

  // 显示错误提示
  showError(errorInfo);

  return errorInfo;
}

// 导出函数
module.exports = {
  handle: handleError,
  showToast: showToast,
  showError: showError
};