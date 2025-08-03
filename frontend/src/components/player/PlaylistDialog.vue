<template>
  <q-card class="playlist-dialog">
    <!-- 头部 -->
    <q-card-section class="playlist-header">
      <div class="header-content">
        <h6 class="header-title">播放列表</h6>
        <div class="header-stats">
          <span class="song-count">{{ musicStore.playlist.length }} 首歌曲</span>
          <span class="separator">•</span>
          <span class="total-duration">{{ totalDuration }}</span>
        </div>
      </div>
      
      <div class="header-actions">
        <q-btn
          flat
          round
          dense
          icon="clear_all"
          @click="clearPlaylist"
          class="action-btn"
        >
          <q-tooltip>清空列表</q-tooltip>
        </q-btn>
        
        <q-btn
          flat
          round
          dense
          icon="close"
          @click="$emit('close')"
          class="action-btn"
        />
      </div>
    </q-card-section>

    <q-separator />

    <!-- 播放模式切换 -->
    <q-card-section class="mode-section">
      <div class="mode-controls">
        <q-btn-toggle
          v-model="currentMode"
          toggle-color="primary"
          :options="modeOptions"
          @update:model-value="onModeChange"
          class="mode-toggle"
        />
        
        <q-btn
          flat
          dense
          icon="shuffle"
          :color="currentMode === 'random' ? 'primary' : 'grey-5'"
          @click="shufflePlaylist"
          class="shuffle-btn"
        >
          <q-tooltip>随机播放</q-tooltip>
        </q-btn>
      </div>
    </q-card-section>

    <q-separator />

    <!-- 歌曲列表 -->
    <q-card-section class="playlist-content">
      <q-scroll-area class="song-list" style="height: 400px">
        <q-list>
          <q-item
            v-for="(song, index) in musicStore.playlist"
            :key="song.id"
            clickable
            v-ripple
            :class="{
              'current-song': song.id === musicStore.currentSong?.id,
              'playing': song.id === musicStore.currentSong?.id && musicStore.isPlaying
            }"
            @click="playSong(song, index)"
            class="song-item"
          >
            <!-- 播放状态指示器 -->
            <q-item-section avatar class="song-index">
              <div v-if="song.id === musicStore.currentSong?.id" class="current-indicator">
                <q-icon
                  :name="musicStore.isPlaying ? 'equalizer' : 'pause'"
                  :class="{ 'equalizer-animation': musicStore.isPlaying }"
                  color="primary"
                  size="sm"
                />
              </div>
              <span v-else class="index-number">{{ index + 1 }}</span>
            </q-item-section>

            <!-- 歌曲封面 -->
            <q-item-section avatar>
              <q-img
                :src="song.cover"
                class="song-cover"
                loading="lazy"
              >
                <div v-if="song.id === musicStore.currentSong?.id" class="cover-overlay">
                  <q-icon
                    :name="musicStore.isPlaying ? 'pause' : 'play_arrow'"
                    color="white"
                    size="sm"
                  />
                </div>
              </q-img>
            </q-item-section>

            <!-- 歌曲信息 -->
            <q-item-section>
              <q-item-label class="song-title">{{ song.title }}</q-item-label>
              <q-item-label caption class="song-info">
                {{ song.artist }} • {{ song.album }}
              </q-item-label>
              
              <!-- 歌曲标签 -->
              <div v-if="song.tags" class="song-tags">
                <q-chip
                  v-for="tag in song.tags.slice(0, 2)"
                  :key="tag"
                  :label="tag"
                  size="xs"
                  color="grey-7"
                  text-color="white"
                  class="tag-chip"
                />
              </div>
            </q-item-section>

            <!-- 歌曲时长 -->
            <q-item-section side class="song-duration">
              <div class="duration-text">{{ formatDuration(song.duration) }}</div>
            </q-item-section>

            <!-- 操作按钮 -->
            <q-item-section side class="song-actions">
              <div class="action-buttons">
                <q-btn
                  flat
                  round
                  dense
                  icon="favorite_border"
                  size="sm"
                  @click.stop="toggleFavorite(song)"
                  class="action-btn"
                >
                  <q-tooltip>添加到收藏</q-tooltip>
                </q-btn>
                
                <q-btn
                  flat
                  round
                  dense
                  icon="more_vert"
                  size="sm"
                  @click.stop
                  class="action-btn"
                >
                  <q-menu>
                    <q-list style="min-width: 100px">
                      <q-item clickable v-close-popup @click="downloadSong(song)">
                        <q-item-section avatar><q-icon name="download" /></q-item-section>
                        <q-item-section>下载</q-item-section>
                      </q-item>
                      <q-item clickable v-close-popup @click="shareSong(song)">
                        <q-item-section avatar><q-icon name="share" /></q-item-section>
                        <q-item-section>分享</q-item-section>
                      </q-item>
                      <q-item clickable v-close-popup @click="removeSong(song)">
                        <q-item-section avatar><q-icon name="remove" /></q-item-section>
                        <q-item-section>移除</q-item-section>
                      </q-item>
                    </q-list>
                  </q-menu>
                </q-btn>
              </div>
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-card-section>

    <!-- 底部操作 -->
    <q-separator />
    
    <q-card-section class="playlist-footer">
      <div class="footer-actions">
        <q-btn
          flat
          label="导入歌曲"
          icon="add"
          @click="importSongs"
          class="import-btn"
        />
        
        <q-btn
          flat
          label="保存列表"
          icon="save"
          @click="savePlaylist"
          class="save-btn"
        />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMusicStore, PlayMode, type Song } from '@/stores/music'

// 事件定义
const emit = defineEmits<{
  close: []
}>()

const musicStore = useMusicStore()

// 响应式数据
const currentMode = ref(musicStore.playMode)

// 播放模式选项
const modeOptions = [
  { label: '顺序', value: PlayMode.SEQUENCE, icon: 'list' },
  { label: '循环', value: PlayMode.REPEAT_ALL, icon: 'repeat' },
  { label: '单曲', value: PlayMode.REPEAT, icon: 'repeat_one' }
]

// 计算属性
const totalDuration = computed(() => {
  const total = musicStore.playlist.reduce((sum, song) => sum + song.duration, 0)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  
  if (hours > 0) {
    return `${hours} 小时 ${minutes} 分钟`
  }
  return `${minutes} 分钟`
})

// 方法
const playSong = (song: Song, index: number) => {
  musicStore.playSong(song, index)
}

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const onModeChange = (mode: PlayMode) => {
  musicStore.playMode = mode
}

const shufflePlaylist = () => {
  currentMode.value = PlayMode.RANDOM
  musicStore.playMode = PlayMode.RANDOM
}

const clearPlaylist = () => {
  // TODO: 添加确认对话框
  musicStore.playlist = []
  emit('close')
}

const toggleFavorite = (song: Song) => {
  // TODO: 实现收藏功能
  console.log('收藏歌曲:', song.title)
}

const downloadSong = (song: Song) => {
  // TODO: 实现下载功能
  console.log('下载歌曲:', song.title)
}

const shareSong = (song: Song) => {
  // TODO: 实现分享功能
  console.log('分享歌曲:', song.title)
}

const removeSong = (song: Song) => {
  musicStore.removeFromPlaylist(song.id)
}

const importSongs = () => {
  // TODO: 实现导入歌曲功能
  console.log('导入歌曲')
}

const savePlaylist = () => {
  // TODO: 实现保存播放列表功能
  console.log('保存播放列表')
}
</script>

<style lang="sass" scoped>
.playlist-dialog
  width: 420px
  max-width: 90vw
  height: 600px
  max-height: 90vh
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)
  color: white

.playlist-header
  padding: 16px 20px
  
.header-content
  .header-title
    margin: 0 0 4px 0
    color: white
    font-weight: 600
    
  .header-stats
    font-size: 12px
    color: #b0b0b0
    
    .separator
      margin: 0 8px

.header-actions
  display: flex
  gap: 4px
  margin-top: 8px

.action-btn
  color: #b0b0b0
  
  &:hover
    color: white

.mode-section
  padding: 12px 20px
  
.mode-controls
  display: flex
  align-items: center
  justify-content: space-between

.mode-toggle
  background: rgba(255, 255, 255, 0.1)
  border-radius: 8px

.shuffle-btn
  color: #b0b0b0
  
  &:hover
    color: white

.playlist-content
  padding: 0

.song-list
  .q-list
    padding: 0

.song-item
  padding: 12px 20px
  transition: all 0.3s ease
  border-radius: 8px
  margin: 0 8px 4px 8px
  
  &:hover
    background: rgba(74, 144, 226, 0.1)
    
  &.current-song
    background: rgba(74, 144, 226, 0.2)
    border-left: 3px solid #4a90e2
    
  &.playing
    .song-title
      color: #4a90e2

.song-index
  min-width: 40px
  
.current-indicator
  display: flex
  align-items: center
  justify-content: center
  
.equalizer-animation
  animation: equalizer 1s ease-in-out infinite alternate

.index-number
  font-size: 12px
  color: #b0b0b0
  text-align: center

.song-cover
  width: 40px
  height: 40px
  border-radius: 4px
  position: relative
  
.cover-overlay
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  background: rgba(0, 0, 0, 0.6)
  display: flex
  align-items: center
  justify-content: center
  border-radius: 4px

.song-title
  color: white
  font-weight: 500
  margin-bottom: 4px
  
.song-info
  color: #b0b0b0
  font-size: 12px

.song-tags
  margin-top: 4px
  
.tag-chip
  margin-right: 4px

.song-duration
  min-width: 50px
  
.duration-text
  font-size: 12px
  color: #b0b0b0
  text-align: right

.song-actions
  opacity: 0
  transition: opacity 0.3s ease
  
.song-item:hover .song-actions
  opacity: 1

.action-buttons
  display: flex
  gap: 4px

.playlist-footer
  padding: 16px 20px
  
.footer-actions
  display: flex
  justify-content: space-between

.import-btn, .save-btn
  color: #b0b0b0
  
  &:hover
    color: white

// 动画
@keyframes equalizer
  0%
    transform: scaleY(1)
  100%
    transform: scaleY(1.5)

// 响应式适配
@media (max-width: 480px)
  .playlist-dialog
    width: 100vw
    height: 100vh
    max-width: 100vw
    max-height: 100vh
    
  .song-item
    padding: 8px 16px
    margin: 0 4px 2px 4px
    
  .song-actions
    opacity: 1 // 移动端始终显示操作按钮
</style>