<template>
  <div class="mini-player">
    <!-- 桌面端布局 -->
    <div v-if="$q.screen.gt.sm" class="desktop-player">
      <!-- 左侧：歌曲信息 -->
      <div class="song-info">
        <q-img
          :src="musicStore.currentSong?.cover || '/images/default-cover.jpg'"
          class="album-cover"
          @click="showFullPlayer = true"
        >
          <div class="absolute-full flex flex-center">
            <q-icon
              v-if="!musicStore.isPlaying"
              name="play_arrow"
              size="sm"
              color="white"
              class="play-overlay"
            />
          </div>
        </q-img>
        
        <div class="song-details">
          <div class="song-title">{{ musicStore.currentSong?.title }}</div>
          <div class="artist-name">{{ musicStore.currentSong?.artist }}</div>
        </div>
        
        <!-- 收藏按钮 -->
        <q-btn
          flat
          round
          dense
          icon="favorite_border"
          class="favorite-btn"
          @click="toggleFavorite"
        />
      </div>

      <!-- 中间：播放控制 -->
      <div class="player-controls">
        <div class="control-buttons">
          <q-btn
            flat
            round
            dense
            icon="shuffle"
            :color="playMode === 'random' ? 'primary' : 'grey-5'"
            @click="musicStore.togglePlayMode"
          />
          
          <q-btn
            flat
            round
            dense
            icon="skip_previous"
            :disable="!musicStore.canPlayPrevious"
            @click="musicStore.previousSong"
          />
          
          <q-btn
            round
            :icon="musicStore.isPlaying ? 'pause' : 'play_arrow'"
            color="primary"
            size="md"
            @click="musicStore.togglePlay"
            class="play-btn"
          />
          
          <q-btn
            flat
            round
            dense
            icon="skip_next"
            :disable="!musicStore.canPlayNext"
            @click="musicStore.nextSong"
          />
          
          <q-btn
            flat
            round
            dense
            :icon="getRepeatIcon"
            :color="isRepeatMode ? 'primary' : 'grey-5'"
            @click="musicStore.togglePlayMode"
          />
        </div>
        
        <!-- 进度条 -->
        <div class="progress-container">
          <span class="time-display">{{ musicStore.formatTime(musicStore.currentTime) }}</span>
          <q-slider
            v-model="musicStore.currentTime"
            :max="musicStore.duration"
            :step="1"
            color="primary"
            track-color="grey-8"
            class="progress-slider"
            @update:model-value="onSeek"
          />
          <span class="time-display">{{ musicStore.formatTime(musicStore.duration) }}</span>
        </div>
      </div>

      <!-- 右侧：音量和更多 -->
      <div class="player-actions">
        <q-btn
          flat
          round
          dense
          icon="queue_music"
          @click="showPlaylist = true"
        />
        
        <div class="volume-control">
          <q-btn
            flat
            round
            dense
            :icon="volumeIcon"
            @click="toggleMute"
          />
          <q-slider
            v-model="musicStore.volume"
            :max="1"
            :step="0.01"
            color="primary"
            track-color="grey-8"
            class="volume-slider"
            @update:model-value="musicStore.setVolume"
          />
        </div>
        
        <q-btn
          flat
          round
          dense
          icon="fullscreen"
          @click="showFullPlayer = true"
        />
      </div>
    </div>

    <!-- 移动端布局 -->
    <div v-else class="mobile-player" @click="showFullPlayer = true">
      <div class="mobile-info">
        <q-img
          :src="musicStore.currentSong?.cover || '/images/default-cover.jpg'"
          class="mobile-cover"
        />
        
        <div class="mobile-details">
          <div class="mobile-title">{{ musicStore.currentSong?.title }}</div>
          <div class="mobile-artist">{{ musicStore.currentSong?.artist }}</div>
        </div>
      </div>
      
      <div class="mobile-controls">
        <q-btn
          flat
          round
          icon="skip_previous"
          @click.stop="musicStore.previousSong"
        />
        
        <q-btn
          round
          :icon="musicStore.isPlaying ? 'pause' : 'play_arrow'"
          color="primary"
          @click.stop="musicStore.togglePlay"
        />
        
        <q-btn
          flat
          round
          icon="skip_next"
          @click.stop="musicStore.nextSong"
        />
      </div>
    </div>

    <!-- 进度条 (移动端独立) -->
    <div v-if="$q.screen.lt.md" class="mobile-progress">
      <q-linear-progress
        :value="musicStore.progress / 100"
        color="primary"
        track-color="grey-8"
        size="2px"
      />
    </div>

    <!-- 全屏播放器对话框 -->
    <q-dialog
      v-model="showFullPlayer"
      maximized
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <FullPlayer @close="showFullPlayer = false" />
    </q-dialog>

    <!-- 播放列表对话框 -->
    <q-dialog v-model="showPlaylist" position="right">
      <PlaylistDialog @close="showPlaylist = false" />
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMusicStore, PlayMode } from '@/stores/music'
import FullPlayer from './FullPlayer.vue'
import PlaylistDialog from './PlaylistDialog.vue'

const musicStore = useMusicStore()

// 响应式数据
const showFullPlayer = ref(false)
const showPlaylist = ref(false)
const isFavorite = ref(false)

// 计算属性
const playMode = computed(() => musicStore.playMode)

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
</script>

<style lang="sass" scoped>
.mini-player
  height: 90px
  background: linear-gradient(90deg, rgba(26, 26, 46, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%)
  backdrop-filter: blur(20px)
  border-top: 1px solid rgba(74, 144, 226, 0.3)

.desktop-player
  display: flex
  align-items: center
  height: 100%
  padding: 0 20px
  gap: 20px

.song-info
  display: flex
  align-items: center
  gap: 12px
  min-width: 250px
  
.album-cover
  width: 60px
  height: 60px
  border-radius: 8px
  cursor: pointer
  transition: all 0.3s ease
  
  &:hover
    transform: scale(1.05)
    
.play-overlay
  background: rgba(0, 0, 0, 0.5)
  border-radius: 50%
  padding: 8px

.song-details
  flex: 1
  min-width: 0
  
.song-title
  font-size: 14px
  font-weight: 500
  color: white
  white-space: nowrap
  overflow: hidden
  text-overflow: ellipsis
  
.artist-name
  font-size: 12px
  color: #b0b0b0
  white-space: nowrap
  overflow: hidden
  text-overflow: ellipsis

.favorite-btn
  color: #b0b0b0
  transition: color 0.3s ease
  
  &:hover
    color: #ff4757

.player-controls
  flex: 1
  display: flex
  flex-direction: column
  align-items: center
  gap: 8px
  
.control-buttons
  display: flex
  align-items: center
  gap: 8px
  
.play-btn
  transition: all 0.3s ease
  
  &:hover
    transform: scale(1.1)

.progress-container
  display: flex
  align-items: center
  gap: 12px
  width: 100%
  max-width: 500px
  
.time-display
  font-size: 12px
  color: #b0b0b0
  min-width: 40px
  text-align: center
  
.progress-slider
  flex: 1

.player-actions
  display: flex
  align-items: center
  gap: 8px
  min-width: 200px
  justify-content: flex-end
  
.volume-control
  display: flex
  align-items: center
  gap: 8px
  
.volume-slider
  width: 80px

// 移动端样式
.mobile-player
  display: flex
  align-items: center
  justify-content: space-between
  padding: 12px 16px
  cursor: pointer
  
.mobile-info
  display: flex
  align-items: center
  gap: 12px
  flex: 1
  min-width: 0
  
.mobile-cover
  width: 48px
  height: 48px
  border-radius: 6px
  
.mobile-details
  flex: 1
  min-width: 0
  
.mobile-title
  font-size: 14px
  font-weight: 500
  color: white
  white-space: nowrap
  overflow: hidden
  text-overflow: ellipsis
  
.mobile-artist
  font-size: 12px
  color: #b0b0b0
  white-space: nowrap
  overflow: hidden
  text-overflow: ellipsis

.mobile-controls
  display: flex
  align-items: center
  gap: 4px
  
.mobile-progress
  height: 2px
  
// 动画效果
.q-btn
  transition: all 0.3s ease
  
  &:hover
    transform: translateY(-2px)

// 响应式调整
@media (max-width: 1200px)
  .volume-control
    display: none
    
@media (max-width: 900px)
  .time-display
    display: none
    
  .progress-container
    max-width: 300px
</style>