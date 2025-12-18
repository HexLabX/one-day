const express = require('express');
const path = require('path');
const cors = require('cors');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// 路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// API 路由用于获取配置
app.get('/api/config', (req, res) => {
  res.sendFile(path.join(__dirname, 'customize.json'));
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🎂 生日祝福服务器运行在 http://localhost:${PORT}`);
  console.log(`🎉 请在浏览器中访问: http://localhost:${PORT}`);
});

// 优雅关闭
process.on('SIGTERM', () => {
  console.log('服务器正在关闭...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n服务器正在关闭...');
  process.exit(0);
});