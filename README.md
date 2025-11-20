# 我的博客网站

一个现代化、响应式的个人博客网站。

## 功能特性

- 响应式设计,支持所有设备
- 优雅的动画效果
- 文章展示系统
- 联系方式展示
- SEO优化

## 项目结构

```
网站制作/
├── index.html          # 主页
├── article.html        # 文章详情页模板
├── 404.html           # 404错误页面
├── style.css          # 主样式表
├── script.js          # 交互脚本
├── favicon.ico        # 网站图标
└── README.md          # 说明文档
```

## 本地预览

直接用浏览器打开 `index.html` 即可预览。

## 部署方法

### 方法一: GitHub Pages (推荐,免费)

1. 在GitHub创建一个新仓库
2. 上传所有文件到仓库
3. 进入仓库 Settings > Pages
4. 选择 main 分支作为源
5. 保存后等待几分钟,访问提供的链接

### 方法二: Vercel (免费,速度快)

1. 访问 https://vercel.com
2. 用GitHub账号登录
3. 导入你的GitHub仓库
4. 点击部署,自动完成

### 方法三: Netlify (免费)

1. 访问 https://www.netlify.com
2. 拖拽整个文件夹到Netlify Drop区域
3. 自动部署完成,获得网址

### 方法四: 传统虚拟主机

1. 购买域名和虚拟主机空间
2. 通过FTP上传所有文件到服务器
3. 访问你的域名

## 自定义设置

### 修改联系方式

编辑 `index.html` 第75-91行:

```html
<a href="mailto:your.email@example.com">your.email@example.com</a>
<p>your_wechat_id</p>
<a href="https://github.com/yourusername">github.com/yourusername</a>
```

### 修改颜色主题

编辑 `style.css` 第9-17行的CSS变量:

```css
:root {
    --primary-color: #2563eb;    /* 主色调 */
    --secondary-color: #1e40af;  /* 次要色 */
    /* ... */
}
```

### 添加新文章

复制 `index.html` 中的文章卡片代码块(第48-58行),修改内容即可。

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge
- 移动端浏览器

## 技术栈

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- Vanilla JavaScript
- 无需构建工具,开箱即用

## 许可证

MIT License - 自由使用和修改
