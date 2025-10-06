# 工具类目录

这个目录包含项目中使用的各种工具类和辅助函数。

## 文件说明

### errorHandler.js
统一的错误处理工具，提供：
- 网络错误处理
- 存储错误处理
- API错误处理
- 输入验证错误处理
- 统一的错误提示界面

## 使用方法

```javascript
// 引入错误处理工具
const ErrorHandler = require('./utils/errorHandler.js');

// 处理网络错误
ErrorHandler.handle(networkError, 'network');

// 处理存储错误
ErrorHandler.handle(storageError, 'storage');

// 显示简单提示
ErrorHandler.showToast('操作成功', 'success');
```

## 扩展建议

可以根据需要添加更多工具类：
- `storage.js` - 本地存储工具
- `validator.js` - 数据验证工具
- `formatter.js` - 数据格式化工具
- `performance.js` - 性能监控工具