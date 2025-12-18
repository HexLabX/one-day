# 🎉 one-day 🎂

生日祝福单页应用


## 🛠️ 技术栈

### 前端技术
- **HTML5** - 语义化结构
- **CSS3** - 动画和响应式设计
- **JavaScript (ES6+)** - 交互逻辑
- **Canvas API** - 自定义烟花动画
- **GSAP (TweenMax)** - 专业动画库（通过 CDN 加载）
- **Google Fonts** - 中文字体支持

### 后端技术
- **Node.js** - 服务器环境 (v20.18.0+)
- **Express.js** - Web 框架
- **Compression** - Gzip 压缩
- **CORS** - 跨域支持

## 📁 项目结构

```
HappyBirthday-frontend/
├── package.json               # 项目配置和依赖
├── server.js                  # Express 服务器
├── index.html                 # 主页面入口
├── customize.json             # 配置文件（个性化内容）
├── script/                    # JavaScript 文件
│   ├── main.js               # 主要应用逻辑
│   └── firework.js           # 烟花动画效果
├── style/                     # CSS 样式文件
│   └── style.css             # 主样式表
├── img/                      # 图片资源
│   ├── *.svg                 # 气球和装饰图标
│   ├── lydia*.png            # 默认头像图片
│   └── *.svg                 # 播放/暂停按钮图标
├── music/                    # 音频文件
│   └── bgMusic.mp3          # 背景音乐
└── fonts/                    # 字体文件
    └── LXGWWenKai-Regular.ttf  # 中文字体
```

## 🚀 环境要求

- **Node.js**: >= 20.18.0
- **npm**: >= 10.0.0
- **现代浏览器**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

## 💻 开发环境

### 1. 安装依赖

```bash
# 克隆或下载项目后，进入项目目录
cd HappyBirthday-frontend

# 安装项目依赖
npm install
```

### 2. 启动开发服务器

```bash
# 方式一：使用 npm start（生产模式）
npm start

# 方式二：使用 npm run dev（开发模式，支持热重载）
npm run dev
```

服务器启动后会显示：
```
🎂 生日祝福服务器运行在 http://localhost:3000
🎉 请在浏览器中访问: http://localhost:3000
```

### 3. 开发环境特性

- ✅ **自动重启**：代码修改后服务器自动重启（使用 nodemon）
- ✅ **跨域解决**：通过 Express 服务器解决 fetch API 的跨域问题
- ✅ **Gzip 压缩**：自动压缩静态资源，提高加载速度
- ✅ **热重载**：前端文件修改后刷新浏览器即可看到效果

### 4. 开发注意事项

- 不能直接双击打开 `index.html`，因为浏览器的安全限制会导致 `fetch("customize.json")` 失败
- 必须通过 Node.js 服务器运行项目
- 修改 `customize.json` 后需要重启服务器或刷新浏览器

## 🎨 个性化配置

### 修改 customize.json

```json
{
  "greeting": "你好啊！👋",
  "name": "收件人姓名🌸",
  "greetingText": "祝福语内容 💖🌷",
  "wishText": "生日祝福语",
  "imagePath": "img/lydia2.png",
  "text1": "第一段文字内容",
  "textInChatBox": "聊天框内容",
  "sendButtonLabel": "发送💕",
  "text2": "第二段文字内容",
  "text3": "第三段文字内容",
  "text4": "第四段文字内容",
  "text4Adjective": "特殊的事情✨",
  "text5Entry": "因为，",
  "text5Content": "你对于我来说，很特殊💎",
  "smiley": ":)",
  "bigTextPart1": "所",
  "bigTextPart2": "以",
  "wishHeading": "生日快乐啊!️",
  "outroText": "我希望你喜欢这个小小的惊喜!🥰🎁",
  "replayText": "如果你喜欢的话，可以再看一次哦!或者……🔄💕",
  "outroSmiley": ":)",
  "music": "./music/bgMusic.mp3",
  "fonts": [
    {
      "name": "shiliu",
      "path": "https://fonts.googleapis.com/css?family=Ma+Shan+Zheng&display=swap"
    }
  ]
}
```

### 自定义图片和音乐

1. **替换头像图片**
   - 将新的头像图片放入 `img/` 目录
   - 修改 `customize.json` 中的 `imagePath` 字段

2. **替换背景音乐**
   - 将新的音乐文件放入 `music/` 目录
   - 修改 `customize.json` 中的 `music` 字段

## 🏗️ 构建和优化

### 生产构建

```bash
# 执行完整的构建流程（压缩 CSS 和 JS）
npm run build

# 构建后预览优化版本
npm run preview
```

### 构建说明

构建工具会生成优化后的文件：
- `dist/style/style.min.css` - 压缩后的 CSS
- `dist/script/bundle.min.js` - 压缩并合并后的 JS

## 🌐 生产环境部署

### 1. 传统服务器部署

```bash
# 在服务器上安装 Node.js
# 上传项目文件到服务器

# 安装依赖
npm install --production

# 启动应用
npm start

# 推荐使用 PM2 进程管理器
npm install -g pm2
pm2 start server.js --name "birthday-app"
pm2 startup
pm2 save
```

### 2. Docker 部署

创建 `Dockerfile`：

```dockerfile
FROM node:20-alpine

WORKDIR /app

# 复制 package 文件
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制项目文件
COPY . .

# 暴露端口
EXPOSE 3000

# 启动应用
CMD ["npm", "start"]
```

构建和运行：

```bash
# 构建镜像
docker build -t birthday-app .

# 运行容器
docker run -d -p 3000:3000 --name birthday-container birthday-app
```

### 3. 云平台部署

#### Vercel 部署
```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

#### Railway 部署
1. 推送代码到 GitHub
2. 在 Railway 中导入项目
3. Railway 会自动检测 Node.js 项目并部署

#### Heroku 部署
```bash
# 安装 Heroku CLI
npm install -g heroku

# 登录并创建应用
heroku login
heroku create your-birthday-app

# 部署
git push heroku main
```

### 4. Nginx 反向代理配置

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔧 环境变量配置

创建 `.env` 文件：

```env
PORT=3000
NODE_ENV=production
```

## 🐛 故障排除

### 常见问题

1. **音频无法播放**
   - 现代浏览器要求用户交互后才能播放音频
   - 确保音乐文件格式正确（推荐 MP3）
   - 检查音乐文件路径

2. **动画不流畅**
   - 检查浏览器是否支持 CSS3 和 JavaScript ES6+
   - 关闭其他占用资源的标签页
   - 确保硬件加速已启用

3. **字体显示异常**
   - 检查网络连接（Google Fonts 需要联网）
   - 确保字体文件路径正确

4. **服务器启动失败**
   ```bash
   # 检查端口是否被占用
   netstat -ano | findstr :3000   # Windows
   lsof -i :3000                  # macOS/Linux

   # 使用不同端口
   PORT=8080 npm start
   ```

5. **依赖安装失败**
   ```bash
   # 清除 npm 缓存
   npm cache clean --force

   # 删除 node_modules 重新安装
   rm -rf node_modules package-lock.json
   npm install
   ```

### 开发环境调试

```bash
# 查看 Express 日志
DEBUG=express:* npm start

# 检查网络请求
# 在浏览器开发者工具的 Network 标签页中查看
# 应该能看到 customize.json 请求成功
```

## 🎨 自定义样式

### 修改主题颜色
在 `style/style.css` 中修改 CSS 变量：

```css
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #4ecdc4;
  --text-color: #2c3e50;
  --background-color: #f8f9fa;
}
```

### 修改动画效果
在 `script/main.js` 中调整 GSAP 动画参数：

```javascript
// 修改动画持续时间
const animationDuration = 2; // 秒

// 修改动画缓动效果
const easing = "power2.inOut";
```

### 烟花效果定制
在 `script/firework.js` 中调整烟花参数：

```javascript
// 修改烟花颜色
const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'];

// 修改粒子数量
const particleCount = 30;

// 修改爆炸大小
const explosionRadius = 120;
```

## 📊 性能优化

### 开发环境优化
- 使用 `npm run dev` 启用热重载
- 开启浏览器开发者工具的 Performance 面板监控性能

### 生产环境优化
- 执行 `npm run build` 压缩资源
- 启用 Gzip 压缩
- 使用 CDN 加速静态资源
- 配置浏览器缓存策略
