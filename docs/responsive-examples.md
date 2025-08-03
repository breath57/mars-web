# 响应式设计实现示例

## 🎵 音乐播放器响应式设计

### 移动端布局 (xs: 320px - sm: 479px)
```vue
<template>
  <div class="music-player-mobile">
    <!-- 专辑封面居中显示 -->
    <div class="album-cover-container">
      <q-img 
        :src="currentSong.cover" 
        class="album-cover rotating"
        :class="{ 'paused': !isPlaying }"
      />
    </div>
    
    <!-- 歌曲信息 -->
    <div class="song-info text-center">
      <h3 class="song-title">{{ currentSong.title }}</h3>
      <p class="artist-name">华晨宇</p>
    </div>
    
    <!-- 进度条 -->
    <div class="progress-container">
      <q-slider 
        v-model="currentTime"
        :max="duration"
        color="primary"
        track-color="grey-3"
        @change="seekTo"
      />
      <div class="time-display">
        <span>{{ formatTime(currentTime) }}</span>
        <span>{{ formatTime(duration) }}</span>
      </div>
    </div>
    
    <!-- 控制按钮 - 大号触摸友好 -->
    <div class="controls-mobile">
      <q-btn 
        round 
        size="lg" 
        icon="skip_previous"
        @click="previousSong"
        class="control-btn"
      />
      <q-btn 
        round 
        size="xl" 
        :icon="isPlaying ? 'pause' : 'play_arrow'"
        @click="togglePlay"
        class="play-btn-mobile"
        color="primary"
      />
      <q-btn 
        round 
        size="lg" 
        icon="skip_next"
        @click="nextSong"
        class="control-btn"
      />
    </div>
  </div>
</template>

<style scoped>
.music-player-mobile {
  padding: 20px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.album-cover {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  margin: 0 auto;
}

.controls-mobile {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  padding: 20px 0;
}

.play-btn-mobile {
  width: 80px;
  height: 80px;
}

.control-btn {
  width: 60px;
  height: 60px;
}
</style>
```

### 平板布局 (md: 768px - lg: 1023px)
```vue
<template>
  <div class="music-player-tablet">
    <div class="player-left">
      <q-img 
        :src="currentSong.cover" 
        class="album-cover-tablet"
      />
    </div>
    
    <div class="player-right">
      <div class="song-info-tablet">
        <h2>{{ currentSong.title }}</h2>
        <h4>华晨宇</h4>
        <p class="album-name">{{ currentSong.album }}</p>
      </div>
      
      <div class="controls-tablet">
        <div class="control-buttons">
          <q-btn round icon="shuffle" />
          <q-btn round icon="skip_previous" />
          <q-btn 
            round 
            size="lg"
            :icon="isPlaying ? 'pause' : 'play_arrow'"
            color="primary"
            @click="togglePlay"
          />
          <q-btn round icon="skip_next" />
          <q-btn round icon="repeat" />
        </div>
        
        <div class="progress-tablet">
          <span>{{ formatTime(currentTime) }}</span>
          <q-slider 
            v-model="currentTime"
            :max="duration"
            class="time-slider"
          />
          <span>{{ formatTime(duration) }}</span>
        </div>
        
        <div class="volume-control">
          <q-icon name="volume_up" />
          <q-slider 
            v-model="volume"
            :max="1"
            :step="0.1"
            class="volume-slider"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.music-player-tablet {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 40px;
  padding: 40px;
  height: 400px;
}

.album-cover-tablet {
  width: 320px;
  height: 320px;
  border-radius: 20px;
}

.player-right {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</style>
```

### 桌面布局 (lg: 1024px+)
```vue
<template>
  <div class="music-player-desktop">
    <!-- 侧边栏播放列表 -->
    <div class="playlist-sidebar">
      <h3>播放列表</h3>
      <q-list>
        <q-item 
          v-for="song in playlist" 
          :key="song.id"
          clickable
          @click="playSong(song)"
          :class="{ 'current-song': song.id === currentSong.id }"
        >
          <q-item-section avatar>
            <q-img :src="song.cover" class="mini-cover" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ song.title }}</q-item-label>
            <q-item-label caption>{{ song.duration }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
    
    <!-- 主播放区 -->
    <div class="main-player">
      <div class="player-header">
        <q-img 
          :src="currentSong.cover" 
          class="album-cover-desktop"
        />
        <div class="song-details">
          <h1>{{ currentSong.title }}</h1>
          <h3>华晨宇</h3>
          <p>专辑: {{ currentSong.album }}</p>
          <div class="song-tags">
            <q-chip 
              v-for="tag in currentSong.tags" 
              :key="tag"
              color="primary"
              text-color="white"
              size="sm"
            >
              {{ tag }}
            </q-chip>
          </div>
        </div>
      </div>
      
      <div class="player-controls-desktop">
        <div class="control-row">
          <q-btn round icon="shuffle" />
          <q-btn round icon="skip_previous" size="md" />
          <q-btn 
            round 
            :icon="isPlaying ? 'pause' : 'play_arrow'"
            size="xl"
            color="primary"
            @click="togglePlay"
          />
          <q-btn round icon="skip_next" size="md" />
          <q-btn round icon="repeat" />
        </div>
        
        <div class="progress-row">
          <span>{{ formatTime(currentTime) }}</span>
          <q-slider 
            v-model="currentTime"
            :max="duration"
            class="main-slider"
            color="primary"
          />
          <span>{{ formatTime(duration) }}</span>
        </div>
      </div>
    </div>
    
    <!-- 右侧功能区 -->
    <div class="features-sidebar">
      <!-- 音频可视化 -->
      <div class="visualizer">
        <canvas ref="visualizerCanvas"></canvas>
      </div>
      
      <!-- 歌词显示 -->
      <div class="lyrics-display">
        <h4>歌词</h4>
        <div class="lyrics-content">
          <p 
            v-for="(line, index) in lyrics" 
            :key="index"
            :class="{ 'current-line': index === currentLyricIndex }"
          >
            {{ line.text }}
          </p>
        </div>
      </div>
      
      <!-- 音量和其他控制 -->
      <div class="additional-controls">
        <div class="volume-section">
          <q-icon name="volume_up" />
          <q-slider v-model="volume" :max="1" />
        </div>
        <q-btn round icon="favorite_border" />
        <q-btn round icon="share" />
        <q-btn round icon="more_vert" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.music-player-desktop {
  display: grid;
  grid-template-columns: 300px 1fr 300px;
  gap: 20px;
  height: 600px;
  padding: 20px;
}

.album-cover-desktop {
  width: 200px;
  height: 200px;
  border-radius: 15px;
}

.player-header {
  display: flex;
  gap: 30px;
  margin-bottom: 40px;
}
</style>
```

## 🎨 响应式网格系统

### Quasar Grid 系统示例
```vue
<template>
  <div class="responsive-layout">
    <!-- 移动端: 单列布局 -->
    <!-- 平板: 两列布局 -->  
    <!-- 桌面: 三列布局 -->
    <q-row class="q-gutter-md">
      <q-col cols="12" sm="6" md="4" lg="3" xl="2">
        <q-card class="feature-card">
          <q-card-section>
            <h5>最新单曲</h5>
          </q-card-section>
        </q-card>
      </q-col>
      
      <q-col cols="12" sm="6" md="4" lg="3" xl="2">
        <q-card class="feature-card">
          <q-card-section>
            <h5>热门MV</h5>
          </q-card-section>
        </q-card>
      </q-col>
      
      <q-col cols="12" sm="12" md="4" lg="6" xl="8">
        <q-card class="main-content">
          <q-card-section>
            <h5>音乐播放器</h5>
          </q-card-section>
        </q-card>
      </q-col>
    </q-row>
  </div>
</template>
```

## 📱 触摸手势实现

### 滑动切歌功能
```vue
<script setup>
import { useSwipe } from '@vueuse/gesture';

const target = ref();

const { direction } = useSwipe(target, {
  onSwipeEnd(e, direction) {
    if (direction === 'left') {
      nextSong();
    } else if (direction === 'right') {
      previousSong();
    }
  },
  threshold: 50
});
</script>

<template>
  <div ref="target" class="swipeable-player">
    <!-- 播放器内容 -->
  </div>
</template>
```

## 🎭 自适应动画

### 基于屏幕尺寸的动画
```javascript
// composables/useResponsiveAnimation.js
export function useResponsiveAnimation() {
  const { width } = useWindowSize();
  
  const animationConfig = computed(() => {
    if (width.value < 768) {
      // 移动端: 简化动画，节省性能
      return {
        duration: 0.3,
        scale: 1.05,
        blur: 2
      };
    } else if (width.value < 1024) {
      // 平板: 中等动画
      return {
        duration: 0.5,
        scale: 1.1,
        blur: 5
      };
    } else {
      // 桌面: 完整动画效果
      return {
        duration: 0.8,
        scale: 1.2,
        blur: 10,
        particles: true
      };
    }
  });
  
  return { animationConfig };
}
```

## 🔧 响应式组件示例

### 自适应导航菜单
```vue
<template>
  <q-header elevated>
    <q-toolbar>
      <q-btn 
        v-if="$q.screen.lt.md"
        flat 
        dense 
        round 
        icon="menu" 
        aria-label="Menu"
        @click="toggleLeftDrawer"
      />
      
      <q-toolbar-title>火星音乐宇宙</q-toolbar-title>
      
      <!-- 桌面端导航 -->
      <div v-if="$q.screen.gt.sm" class="desktop-nav">
        <q-btn flat label="音乐" />
        <q-btn flat label="视频" />
        <q-btn flat label="图片" />
        <q-btn flat label="社区" />
      </div>
      
      <!-- 搜索框 -->
      <q-input 
        v-if="$q.screen.gt.xs"
        v-model="searchQuery"
        placeholder="搜索歌曲..."
        dark 
        standout
        class="search-input"
      >
        <template v-slot:append>
          <q-icon name="search" />
        </template>
      </q-input>
    </q-toolbar>
  </q-header>
  
  <!-- 移动端侧边抽屉 -->
  <q-drawer
    v-model="leftDrawerOpen"
    show-if-above
    bordered
    :width="280"
  >
    <q-list>
      <q-item clickable>
        <q-item-section avatar>
          <q-icon name="music_note" />
        </q-item-section>
        <q-item-section>音乐</q-item-section>
      </q-item>
      
      <q-item clickable>
        <q-item-section avatar>
          <q-icon name="video_library" />
        </q-item-section>
        <q-item-section>视频</q-item-section>
      </q-item>
    </q-list>
  </q-drawer>
</template>
```

这些示例展示了如何在华晨宇网站中实现完整的响应式设计，确保在所有设备上都有优秀的用户体验！