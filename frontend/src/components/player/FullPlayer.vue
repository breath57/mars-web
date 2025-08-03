<template>
  <div class="full-player">
    <!-- 背景 -->
    <div 
      class="background-blur"
      :style="{ backgroundImage: `url(${musicStore.currentSong?.cover})` }"
    />
    <div class="background-overlay" />

    <!-- 头部操作栏 -->
    <div class="player-header">
      <q-btn
        flat
        round
        icon="keyboard_arrow_down"
        size="lg"
        @click="$emit('close')"
        class="close-btn"
      />
      
      <div class="header-info">
        <div class="text-h6">正在播放</div>
        <div class="text-caption text-grey-4">来自专辑《{{ musicStore.currentSong?.album }}》</div>
      </div>
      
      <q-btn
        flat
        round
        icon="more_vert"
        size="lg"
        class="more-btn"
      >
        <q-menu>
          <q-list style="min-width: 100px">
            <q-item clickable v-close-popup>
              <q-item-section>分享歌曲</q-item-section>
            </q-item>
            <q-item clickable v-close-popup>
              <q-item-section>查看专辑</q-item-section>
            </q-item>
            <q-item clickable v-close-popup>
              <q-item-section>下载歌曲</q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>
    </div>

    <!-- 主内容区 -->
    <div class="player-content">
      <!-- 专辑封面区域 -->
      <div class="album-section">
        <div class="album-container">
          <q-img
            :src="musicStore.currentSong?.cover || '/images/default-cover.jpg'"
            class="album-artwork"
            :class="{ 'rotating': musicStore.isPlaying, 'paused': !musicStore.isPlaying }"
          >
            <!-- 唱片中心圆点 -->
            <div class="record-center" />
            
            <!-- 音频可视化 (可选) -->
            <div v-if="showVisualizer" class="visualizer-overlay">
              <canvas ref="visualizerCanvas" class="visualizer-canvas" />
            </div>
          </q-img>
          
          <!-- 专辑光影效果 -->
          <div class="album-shadow" />
        </div>
      </div>

      <!-- 歌曲信息 -->
      <div class="song-section">
        <div class="song-meta">
          <h2 class="song-title">{{ musicStore.currentSong?.title }}</h2>
          <h4 class="artist-name">{{ musicStore.currentSong?.artist }}</h4>
          
          <!-- 歌曲标签 -->
          <div class="song-tags">
            <q-chip
              v-for="tag in musicStore.currentSong?.tags"
              :key="tag"
              :label="tag"
              color="primary"
              text-color="white"
              size="sm"
              class="q-mr-xs"
            />
          </div>
        </div>

        <!-- 播放控制 -->
        <div class="main-controls">
          <!-- 进度条 -->
          <div class="progress-section">
            <div class="time-row">
              <span class="time-current">{{ musicStore.formatTime(musicStore.currentTime) }}</span>
              <span class="time-total">{{ musicStore.formatTime(musicStore.duration) }}</span>
            </div>
            
            <q-slider
              v-model="musicStore.currentTime"
              :max="musicStore.duration"
              :step="1"
              color="primary"
              track-color="grey-7"
              thumb-color="primary"
              class="main-progress"
              @update:model-value="onSeek"
            />
          </div>

          <!-- 主控制按钮 -->
          <div class="control-row">
            <q-btn
              flat
              round
              size="lg"
              icon="shuffle"
              :color="musicStore.playMode === 'random' ? 'primary' : 'grey-5'"
              @click="musicStore.togglePlayMode"
            />
            
            <q-btn
              flat
              round
              size="xl"
              icon="skip_previous"
              :disable="!musicStore.canPlayPrevious"
              @click="musicStore.previousSong"
            />
            
            <q-btn
              round
              size="80px"
              :icon="musicStore.isPlaying ? 'pause' : 'play_arrow'"
              color="primary"
              @click="musicStore.togglePlay"
              class="main-play-btn mars-glow"
            />
            
            <q-btn
              flat
              round
              size="xl"
              icon="skip_next"
              :disable="!musicStore.canPlayNext"
              @click="musicStore.nextSong"
            />
            
            <q-btn
              flat
              round
              size="lg"
              :icon="getRepeatIcon"
              :color="isRepeatMode ? 'primary' : 'grey-5'"
              @click="musicStore.togglePlayMode"
            />
          </div>
        </div>

        <!-- 底部操作栏 -->
        <div class="bottom-actions">
          <div class="left-actions">
            <q-btn
              flat
              round
              :icon="isFavorite ? 'favorite' : 'favorite_border'"
              :color="isFavorite ? 'red' : 'grey-5'"
              @click="toggleFavorite"
            />
            
            <q-btn
              flat
              round
              icon="download"
              color="grey-5"
              @click="downloadSong"
            />
          </div>

          <!-- 音量控制 -->
          <div class="volume-section">
            <q-btn
              flat
              round
              :icon="volumeIcon"
              @click="toggleMute"
            />
            <q-slider
              v-model="musicStore.volume"
              :max="1"
              :step="0.01"
              color="primary"
              track-color="grey-7"
              class="volume-slider"
              @update:model-value="musicStore.setVolume"
            />
          </div>

          <div class="right-actions">
            <q-btn
              flat
              round
              icon="queue_music"
              color="grey-5"
              @click="showPlaylist = true"
            />
            
            <q-btn
              flat
              round
              icon="equalizer"
              color="grey-5"
              @click="showVisualizer = !showVisualizer"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- 歌词显示 (可选) -->
    <div v-if="showLyrics" class="lyrics-panel">
      <q-scroll-area class="lyrics-content">
        <div
          v-for="(line, index) in lyrics"
          :key="index"
          class="lyric-line"
          :class="{ 'active': index === currentLyricIndex }"
        >
          {{ line.text }}
        </div>
      </q-scroll-area>
    </div>

    <!-- 播放列表对话框 -->
    <q-dialog v-model="showPlaylist" position="right">
      <PlaylistDialog @close="showPlaylist = false" />
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useMusicStore, PlayMode } from '@/stores/music'
import PlaylistDialog from './PlaylistDialog.vue'

// 事件定义
const emit = defineEmits<{
  close: []
}>()

const musicStore = useMusicStore()

// 响应式数据
const showPlaylist = ref(false)
const showLyrics = ref(false)
const showVisualizer = ref(false)
const isFavorite = ref(false)
const currentLyricIndex = ref(0)
const visualizerCanvas = ref<HTMLCanvasElement>()

// 示例歌词数据
const lyrics = ref([
  { time: 0, text: '歌词加载中...' },
  { time: 10, text: '这里会显示歌词内容' },
  { time: 20, text: '随着音乐播放同步滚动' }
])

// 计算属性
const isRepeatMode = computed(() => 
  musicStore.playMode === PlayMode.REPEAT || musicStore.playMode === PlayMode.REPEAT_ALL
)

const getRepeatIcon = computed(() => {
  switch (musicStore.playMode) {
    case PlayMode.REPEAT:
      return 'repeat_one'
    case PlayMode.REPEAT_ALL:
      return 'repeat'
    default:
      return 'repeat'
  }
})

const volumeIcon = computed(() => {
  if (musicStore.volume === 0) return 'volume_off'
  if (musicStore.volume < 0.5) return 'volume_down'
  return 'volume_up'
})

// 方法
const onSeek = (value: number | null) => {
  if (value === null) return
  musicStore.seekTo(value)
}

const toggleMute = () => {
  musicStore.setVolume(musicStore.volume === 0 ? 0.8 : 0)
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
  // TODO: 实现收藏功能
}

const downloadSong = () => {
  // TODO: 实现下载功能
  console.log('下载歌曲:', musicStore.currentSong?.title)
}

// 音频可视化 (简单示例)
const initVisualizer = () => {
  if (!visualizerCanvas.value) return
  
  const canvas = visualizerCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  
  // 简单的可视化动画
  const animate = () => {
    if (!ctx || !canvas) return
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // 绘制音频波形 (模拟)
    ctx.strokeStyle = '#4a90e2'
    ctx.lineWidth = 2
    ctx.beginPath()
    
    for (let i = 0; i < canvas.width; i += 10) {
      const amplitude = Math.random() * (musicStore.isPlaying ? 50 : 10)
      const y = canvas.height / 2 + amplitude * Math.sin(i * 0.1 + Date.now() * 0.005)
      
      if (i === 0) {
        ctx.moveTo(i, y)
      } else {
        ctx.lineTo(i, y)
      }
    }
    
    ctx.stroke()
    
    if (showVisualizer.value) {
      requestAnimationFrame(animate)
    }
  }
  
  if (showVisualizer.value) {
    animate()
  }
}

// 生命周期
onMounted(() => {
  // 设置canvas尺寸
  if (visualizerCanvas.value) {
    visualizerCanvas.value.width = 300
    visualizerCanvas.value.height = 100
  }
})

onUnmounted(() => {
  showVisualizer.value = false
})

// 监听可视化状态变化
const unwatchVisualizer = computed(() => showVisualizer.value)
unwatchVisualizer && initVisualizer()
</script>

<style lang="sass" scoped>
.full-player
  position: relative
  width: 100vw
  height: 100vh
  display: flex
  flex-direction: column
  overflow: hidden

.background-blur
  position: absolute
  top: -20px
  left: -20px
  right: -20px
  bottom: -20px
  background-size: cover
  background-position: center
  filter: blur(30px)
  transform: scale(1.1)
  z-index: -2

.background-overlay
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  background: linear-gradient(135deg, rgba(15, 15, 30, 0.85) 0%, rgba(26, 26, 46, 0.9) 50%, rgba(22, 33, 62, 0.85) 100%)
  z-index: -1

.player-header
  display: flex
  align-items: center
  justify-content: space-between
  padding: 20px
  position: relative
  z-index: 10

.header-info
  text-align: center
  flex: 1

.player-content
  flex: 1
  display: flex
  flex-direction: column
  padding: 0 20px 20px
  
  // 平板横屏和桌面端使用水平布局
  @media (min-width: 768px) and (orientation: landscape), (min-width: 1024px)
    flex-direction: row
    align-items: center
    gap: 60px

.album-section
  display: flex
  justify-content: center
  align-items: center
  flex: 1
  margin-bottom: 30px
  
  @media (min-width: 768px) and (orientation: landscape), (min-width: 1024px)
    margin-bottom: 0
    flex: 0 0 auto

.album-container
  position: relative
  
.album-artwork
  width: 280px
  height: 280px
  border-radius: 50%
  position: relative
  transition: all 0.3s ease
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)
  
  &.rotating
    animation: rotate 20s linear infinite
    
  &.paused
    animation-play-state: paused
    
  @media (min-width: 768px)
    width: 320px
    height: 320px

.record-center
  position: absolute
  top: 50%
  left: 50%
  transform: translate(-50%, -50%)
  width: 40px
  height: 40px
  background: radial-gradient(circle, #1a1a2e 30%, #4a90e2 70%)
  border-radius: 50%
  z-index: 5

.album-shadow
  position: absolute
  top: 20px
  left: -10px
  right: -10px
  bottom: -20px
  background: radial-gradient(ellipse, rgba(74, 144, 226, 0.3) 0%, transparent 70%)
  border-radius: 50%
  z-index: -1

.visualizer-overlay
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  display: flex
  align-items: center
  justify-content: center
  background: rgba(0, 0, 0, 0.3)
  border-radius: 50%

.visualizer-canvas
  border-radius: 50%

.song-section
  flex: 1
  display: flex
  flex-direction: column
  gap: 30px

.song-meta
  text-align: center
  
  @media (min-width: 768px) and (orientation: landscape), (min-width: 1024px)
    text-align: left

.song-title
  color: white
  margin: 0 0 8px 0
  font-weight: 600
  font-size: 24px
  
  @media (min-width: 768px)
    font-size: 28px

.artist-name
  color: #b0b0b0
  margin: 0 0 16px 0
  font-weight: 400
  font-size: 18px

.song-tags
  display: flex
  justify-content: center
  flex-wrap: wrap
  gap: 8px
  
  @media (min-width: 768px) and (orientation: landscape), (min-width: 1024px)
    justify-content: flex-start

.main-controls
  display: flex
  flex-direction: column
  gap: 24px

.progress-section
  .time-row
    display: flex
    justify-content: space-between
    margin-bottom: 8px
    
  .time-current, .time-total
    font-size: 14px
    color: #b0b0b0

.main-progress
  margin: 0

.control-row
  display: flex
  align-items: center
  justify-content: center
  gap: 20px
  
  @media (min-width: 768px)
    gap: 30px

.main-play-btn
  font-size: 32px !important
  transition: all 0.3s ease
  
  &:hover
    transform: scale(1.05)

.bottom-actions
  display: flex
  align-items: center
  justify-content: space-between
  gap: 20px

.left-actions, .right-actions
  display: flex
  gap: 8px

.volume-section
  display: flex
  align-items: center
  gap: 12px
  flex: 1
  max-width: 200px
  justify-content: center

.volume-slider
  flex: 1

.lyrics-panel
  position: absolute
  right: 0
  top: 0
  bottom: 0
  width: 300px
  background: rgba(26, 26, 46, 0.9)
  backdrop-filter: blur(20px)
  border-left: 1px solid rgba(74, 144, 226, 0.3)
  
.lyrics-content
  height: 100%
  padding: 20px

.lyric-line
  padding: 8px 0
  color: #b0b0b0
  transition: all 0.3s ease
  text-align: center
  
  &.active
    color: #4a90e2
    font-weight: 500
    transform: scale(1.05)

// 旋转动画
@keyframes rotate
  from
    transform: rotate(0deg)
  to
    transform: rotate(360deg)

// 移动端适配
@media (max-width: 767px)
  .bottom-actions
    flex-direction: column
    gap: 16px
    
  .volume-section
    max-width: 100%
    
  .album-artwork
    width: 240px
    height: 240px
</style>