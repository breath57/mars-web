# 华晨宇主题网站 - 技术栈文档

## 🏗️ 架构概述

### 整体架构
```
前端 (Vue 3 SPA) → CDN → 宝塔服务器 (Nginx)
                    ↓
              静态资源存储 (音频/视频/图片)
```

### 开发环境
- **操作系统**: Linux (WSL2)
- **开发工具**: Cursor AI + MCP
- **包管理**: npm/yarn
- **版本控制**: Git

## 🎯 核心技术栈

### 前端框架
```json
{
  "vue": "^3.4.0",
  "vue-router": "^4.2.0",
  "pinia": "^2.1.0"
}
```

**选择理由**:
- Vue 3 Composition API 提供更好的逻辑复用
- 优秀的TypeScript支持
- 更小的打包体积
- 活跃的社区生态

### 构建工具
```json
{
  "vite": "^5.0.0",
  "@vitejs/plugin-vue": "^4.5.0"
}
```

**优势**:
- 极快的热更新体验
- 原生ES模块支持
- 优化的生产构建
- 丰富的插件生态

### UI框架选择 (响应式优先)

#### 方案A: Quasar Framework (强烈推荐 - 响应式最佳)
```json
{
  "quasar": "^2.14.0",
  "@quasar/extras": "^1.16.0"
}
```
**响应式优势**:
- 原生支持移动端手势操作
- 内置响应式栅格系统 (xs, sm, md, lg, xl)
- 移动端优化的组件 (QDrawer, QDialog, QBottomSheet)
- 自适应导航 (桌面端Sidebar，移动端Bottom Navigation)
- Touch/Mouse事件自动适配

#### 方案B: Element Plus + 响应式增强
```json
{
  "element-plus": "^2.4.0",
  "@element-plus/icons-vue": "^2.1.0",
  "element-plus-responsive": "^1.0.0"
}
```
**响应式优势**: 
- 组件丰富，桌面端体验优秀
- 需要额外配置移动端适配
- 社区有移动端响应式插件

#### 方案C: Naive UI + Vant (混合方案)
```json
{
  "naive-ui": "^2.35.0",
  "vant": "^4.8.0"
}
```
**响应式优势**: 
- 桌面端用Naive UI，移动端用Vant
- 两套UI保证最佳体验
- 代码复杂度稍高

## 🎵 音频处理技术

### 音频库选择
```json
{
  "howler": "^2.2.3",
  "wavesurfer.js": "^7.7.0"
}
```

### Web Audio API集成
```javascript
// 音频可视化实现
const audioContext = new AudioContext();
const analyser = audioContext.createAnalyser();
analyser.fftSize = 2048;
```

### 音频格式支持
- **主要格式**: MP3, AAC, OGG
- **高质量**: FLAC, WAV (可选)
- **流媒体**: HLS, DASH (未来扩展)

## 🎨 动画和视觉效果

### 动画库
```json
{
  "gsap": "^3.12.0",
  "lottie-web": "^5.12.0",
  "three": "^0.160.0"
}
```

### CSS框架 (响应式核心)
```json
{
  "tailwindcss": "^3.4.0",
  "sass": "^1.69.0",
  "@tailwindcss/container-queries": "^0.1.0",
  "postcss-px-to-viewport": "^1.1.0"
}
```

**响应式特性**:
- **TailwindCSS**: 移动优先的响应式工具类 (sm:, md:, lg:, xl:, 2xl:)
- **Container Queries**: 容器查询，基于组件尺寸而非屏幕尺寸响应
- **Viewport单位**: 自动将px转换为vw/vh，真正的响应式

### 粒子效果和3D
```javascript
// Three.js 粒子系统示例
import * as THREE from 'three';

const particleSystem = {
  geometry: new THREE.BufferGeometry(),
  material: new THREE.PointsMaterial({
    color: 0x4a90e2,
    size: 2,
    blending: THREE.AdditiveBlending
  })
};
```

## 🛠️ 开发工具链

### 代码质量
```json
{
  "eslint": "^8.56.0",
  "prettier": "^3.1.0",
  "@typescript-eslint/parser": "^6.19.0"
}
```

### 类型检查 (可选)
```json
{
  "typescript": "^5.3.0",
  "vue-tsc": "^1.8.0"
}
```

### 测试框架
```json
{
  "vitest": "^1.2.0",
  "@vue/test-utils": "^2.4.0",
  "cypress": "^13.6.0"
}
```

## 📦 常用工具库

### HTTP请求
```json
{
  "axios": "^1.6.0"
}
```

### 日期处理
```json
{
  "dayjs": "^1.11.0"
}
```

### Vue生态工具
```json
{
  "@vueuse/core": "^10.7.0",
  "vue-lazyload": "^3.0.0"
}
```

### 图片处理
```json
{
  "sharp": "^0.33.0",
  "imagemin": "^8.0.0"
}
```

## 🎯 状态管理方案

### Pinia Store结构
```javascript
// stores/music.js
export const useMusicStore = defineStore('music', {
  state: () => ({
    currentSong: null,
    playlist: [],
    isPlaying: false,
    volume: 0.8,
    currentTime: 0,
    duration: 0
  }),
  
  actions: {
    async playSong(song) {
      // 播放逻辑
    },
    
    togglePlay() {
      // 播放/暂停逻辑
    }
  }
});
```

## 🔧 构建和部署配置

### Vite配置优化 (响应式优化)
```javascript
// vite.config.js
export default defineConfig({
  plugins: [
    vue(),
    
    // Quasar框架 (推荐响应式方案)
    quasar({
      sassVariables: 'src/quasar-variables.sass'
    }),
    
    // PWA响应式支持
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: '华晨宇火星音乐宇宙',
        short_name: 'Mars Music',
        description: '华晨宇官方音乐体验网站',
        theme_color: '#4a90e2',
        background_color: '#1a1a2e',
        display: 'standalone',
        orientation: 'portrait-primary',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  
  // 响应式CSS处理
  css: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
        require('postcss-px-to-viewport')({
          viewportWidth: 375, // 设计稿宽度
          viewportHeight: 667,
          unitPrecision: 3,
          viewportUnit: 'vw',
          selectorBlackList: ['.ignore'],
          minPixelValue: 1,
          mediaQuery: false
        })
      ]
    }
  },
  
  build: {
    rollupOptions: {
      output: {
        // 响应式代码分割
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          'audio-vendor': ['howler', 'wavesurfer.js'],
          'ui-vendor': ['quasar'], // 或 'element-plus'
          'mobile-vendor': ['hammerjs', '@vueuse/gesture'],
          'utils-vendor': ['@vueuse/core', 'dayjs']
        }
      }
    },
    
    // 响应式资源优化
    assetsDir: 'assets',
    sourcemap: false,
    
    // 移动端优化的压缩
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log'] // 移除console.log
      }
    }
  },
  
  // 开发服务器 (支持移动端调试)
  server: {
    port: 3000,
    host: '0.0.0.0', // 允许移动端访问
    open: true,
    cors: true
  }
});
```

### 部署配置
```bash
# deploy.sh 集成
npm run build
rsync -avz dist/ user@server:/www/wwwroot/mars.hezhiwei.online/

# 或使用FTP上传
ncftpput -R -v -u mars_hezhiwei 82.157.192.181 / dist/*
```

## 📱 响应式设计 (核心特性)

### 多级断点系统
```scss
// styles/breakpoints.scss
$breakpoints: (
  'xs': 320px,   // 小手机
  'sm': 480px,   // 大手机
  'md': 768px,   // 平板竖屏
  'lg': 1024px,  // 平板横屏/小笔记本
  'xl': 1280px,  // 桌面
  '2xl': 1536px, // 大屏桌面
  '3xl': 1920px  // 超宽屏
);

// 容器查询 (新特性)
@container (min-width: 300px) {
  .music-player {
    grid-template-columns: 1fr 2fr 1fr;
  }
}
```

### 移动端优化工具
```json
{
  "@vant/touch-emulator": "^1.4.0",
  "postcss-px-to-viewport": "^1.1.0",
  "viewport-units-buggyfill": "^0.6.2",
  "@quasar/app-vite": "^1.7.0"
}
```

### 响应式设计模式
```javascript
// 1. 移动优先的Vue组合式函数
import { useBreakpoints } from '@vueuse/core';

const breakpoints = useBreakpoints({
  mobile: 0,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
});

const isMobile = breakpoints.smaller('tablet');
const isTablet = breakpoints.between('tablet', 'laptop');
const isDesktop = breakpoints.greater('laptop');

// 2. 自适应布局组件
const layoutConfig = computed(() => ({
  musicPlayer: {
    cols: isMobile.value ? 12 : isTablet.value ? 6 : 4,
    gutter: isMobile.value ? 16 : 24
  }
}));
```

### 触摸交互增强
```json
{
  "hammerjs": "^2.0.8",
  "@vueuse/gesture": "^2.0.0",
  "swiper": "^11.0.0"
}
```

### PWA响应式配置
```json
{
  "vite-plugin-pwa": "^0.17.0",
  "workbox-webpack-plugin": "^7.0.0"
}
```

**移动端特性**:
- 离线音乐播放
- 桌面快捷方式
- 全屏沉浸式体验
- 后台播放支持

## 🔍 SEO和性能优化

### SEO插件
```json
{
  "@vueuse/head": "^2.0.0",
  "sitemap": "^7.1.0"
}
```

### 性能监控
```json
{
  "web-vitals": "^3.5.0",
  "@sentry/vue": "^7.99.0"
}
```

### 图片懒加载
```javascript
// 使用 VueUse
import { useIntersectionObserver } from '@vueuse/core';

const { stop } = useIntersectionObserver(
  target,
  ([{ isIntersecting }]) => {
    if (isIntersecting) {
      // 加载图片
      stop();
    }
  }
);
```

## 🛡️ 安全配置

### CSP配置
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline';
               style-src 'self' 'unsafe-inline';
               img-src 'self' data: https:;
               media-src 'self' blob:;">
```

### XSS防护
```json
{
  "dompurify": "^3.0.0"
}
```

## 📊 开发工作流

### Git工作流
```bash
# 功能分支开发
git checkout -b feature/music-player
git add .
git commit -m "feat: add music player component"
git push origin feature/music-player

# 合并到主分支
git checkout main
git merge feature/music-player
```

### 自动化部署
```yaml
# .github/workflows/deploy.yml
name: Deploy to Server
on:
  push:
    branches: [main]
    
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - name: Deploy to server
        run: ./deploy.sh
```

## 🔮 未来技术规划

### 渐进式Web应用 (PWA)
```json
{
  "vite-plugin-pwa": "^0.17.0"
}
```

### 服务端渲染 (SSR)
```json
{
  "nuxt": "^3.9.0"
}
```

### 微前端架构
```json
{
  "qiankun": "^2.10.0"
}
```

### WebAssembly集成
- 音频处理性能优化
- 复杂动画计算加速

---

**技术栈版本**: v1.0  
**兼容性**: Vue 3.4+, Node.js 18+  
**更新周期**: 每月技术栈评估和更新  
**维护团队**: 前端开发组