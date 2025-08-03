<script setup lang="ts">
import { onMounted } from 'vue'
import { useMusicStore } from '@/stores/music'
import MainLayout from '@/components/layout/MainLayout.vue'

const musicStore = useMusicStore()

// 初始化应用
onMounted(() => {
  musicStore.initPlaylist()
})
</script>

<template>
  <q-app>
    <MainLayout />
  </q-app>
</template>

<style lang="scss">
// 全局CSS变量定义
:root {
  // 华晨宇火星主题色彩
  --q-primary: #4a90e2;
  --q-secondary: #1a1a2e;
  --q-accent: #16213e;
  --q-dark: #0f0f1e;
  --q-dark-page: #121221;
  --q-positive: #21ba45;
  --q-negative: #c10015;
  --q-info: #31ccec;
  --q-warning: #f2c037;
  
  // 火星主题辅助色
  --mars-gold: #ffd700;
  --mars-silver: #c0c0c0;
  --mars-red: #ff4757;
}

// 全局样式
body {
  font-family: 'Roboto', '-apple-system', 'Helvetica Neue', 'Microsoft YaHei', sans-serif;
  background: linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #16213e 100%);
  min-height: 100vh;
  margin: 0;
  padding: 0;
}

// 自定义滚动条
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(74, 144, 226, 0.6);
  border-radius: 4px;
  
  &:hover {
    background: rgba(74, 144, 226, 0.8);
  }
}

// 火星主题动画
@keyframes mars-glow {
  0% {
    box-shadow: 0 0 5px rgba(74, 144, 226, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(74, 144, 226, 0.6);
  }
  100% {
    box-shadow: 0 0 5px rgba(74, 144, 226, 0.3);
  }
}

.mars-glow {
  animation: mars-glow 2s infinite;
}

// 响应式工具类
.mobile-only {
  display: block;
  @media (min-width: 768px) {
    display: none;
  }
}

.desktop-only {
  display: none;
  @media (min-width: 768px) {
    display: block;
  }
}

.tablet-only {
  display: none;
  @media (min-width: 768px) and (max-width: 1023px) {
    display: block;
  }
}
</style>
