<template>
  <q-page class="music-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="container">
        <div class="header-content">
          <div class="header-text">
            <h1 class="page-title">音乐播放</h1>
            <p class="page-subtitle">探索华晨宇的音乐世界</p>
          </div>
          
          <div class="header-stats">
            <div class="stat-item">
              <div class="stat-number">{{ musicStore.playlist.length }}</div>
              <div class="stat-label">首歌曲</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ totalDuration }}</div>
              <div class="stat-label">总时长</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <div class="container">
        <div class="content-layout">
          <!-- 左侧：播放列表 -->
          <div class="playlist-section">
            <div class="section-header">
              <h3>播放列表</h3>
              <div class="playlist-controls">
                <q-btn
                  flat
                  round
                  dense
                  icon="shuffle"
                  @click="shufflePlaylist"
                  :color="musicStore.playMode === 'random' ? 'primary' : 'grey-5'"
                >
                  <q-tooltip>随机播放</q-tooltip>
                </q-btn>
                
                <q-btn
                  flat
                  round
                  dense
                  icon="play_arrow"
                  @click="playAll"
                  color="primary"
                >
                  <q-tooltip>播放全部</q-tooltip>
                </q-btn>
              </div>
            </div>
            
            <q-list class="song-list">
              <q-item
                v-for="(song, index) in musicStore.playlist"
                :key="song.id"
                clickable
                v-ripple
                @click="playSong(song, index)"
                :class="{
                  'current-song': song.id === musicStore.currentSong?.id,
                  'playing': song.id === musicStore.currentSong?.id && musicStore.isPlaying
                }"
                class="song-item"
              >
                <!-- 播放状态 -->
                <q-item-section avatar class="song-status">
                  <div v-if="song.id === musicStore.currentSong?.id" class="playing-indicator">
                    <q-icon
                      :name="musicStore.isPlaying ? 'equalizer' : 'pause'"
                      :class="{ 'equalizer-animation': musicStore.isPlaying }"
                      color="primary"
                      size="sm"
                    />
                  </div>
                  <span v-else class="song-index">{{ index + 1 }}</span>
                </q-item-section>

                <!-- 歌曲封面 -->
                <q-item-section avatar>
                  <q-img
                    :src="song.cover"
                    class="song-cover"
                  >
                    <div class="cover-play-btn">
                      <q-icon name="play_arrow" color="white" size="sm" />
                    </div>
                  </q-img>
                </q-item-section>

                <!-- 歌曲信息 -->
                <q-item-section>
                  <q-item-label class="song-title">{{ song.title }}</q-item-label>
                  <q-item-label caption class="song-meta">
                    {{ song.artist }} • {{ song.album }}
                  </q-item-label>
                  
                  <!-- 歌曲标签 -->
                  <div v-if="song.tags" class="song-tags">
                    <q-chip
                      v-for="tag in song.tags"
                      :key="tag"
                      :label="tag"
                      size="xs"
                      color="primary"
                      text-color="white"
                      class="tag-chip"
                    />
                  </div>
                </q-item-section>

                <!-- 歌曲时长 -->
                <q-item-section side class="song-duration">
                  {{ formatDuration(song.duration) }}
                </q-item-section>

                <!-- 操作菜单 -->
                <q-item-section side class="song-actions">
                  <q-btn
                    flat
                    round
                    dense
                    icon="more_vert"
                    size="sm"
                    @click.stop
                  >
                    <q-menu>
                      <q-list style="min-width: 100px">
                        <q-item clickable v-close-popup>
                          <q-item-section avatar><q-icon name="favorite" /></q-item-section>
                          <q-item-section>收藏</q-item-section>
                        </q-item>
                        <q-item clickable v-close-popup>
                          <q-item-section avatar><q-icon name="share" /></q-item-section>
                          <q-item-section>分享</q-item-section>
                        </q-item>
                        <q-item clickable v-close-popup>
                          <q-item-section avatar><q-icon name="download" /></q-item-section>
                          <q-item-section>下载</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-btn>
                </q-item-section>
              </q-item>
            </q-list>
          </div>

          <!-- 右侧：当前播放信息 -->
          <div class="player-section">
            <div v-if="musicStore.currentSong" class="current-player">
              <!-- 专辑封面 -->
              <div class="player-cover">
                <q-img
                  :src="musicStore.currentSong.cover"
                  class="cover-image"
                  :class="{ 'rotating': musicStore.isPlaying }"
                >
                  <div class="cover-center" />
                </q-img>
              </div>

              <!-- 歌曲信息 -->
              <div class="player-info">
                <h2 class="current-title">{{ musicStore.currentSong.title }}</h2>
                <h4 class="current-artist">{{ musicStore.currentSong.artist }}</h4>
                <p class="current-album">专辑：{{ musicStore.currentSong.album }}</p>
                
                <!-- 歌曲标签 -->
                <div class="current-tags">
                  <q-chip
                    v-for="tag in musicStore.currentSong.tags"
                    :key="tag"
                    :label="tag"
                    color="primary"
                    text-color="white"
                    size="sm"
                  />
                </div>
              </div>

              <!-- 播放控制 -->
              <div class="player-controls">
                <!-- 进度条 -->
                <div class="progress-section">
                  <div class="time-info">
                    <span>{{ musicStore.formatTime(musicStore.currentTime) }}</span>
                    <span>{{ musicStore.formatTime(musicStore.duration) }}</span>
                  </div>
                  <q-slider
                    v-model="musicStore.currentTime"
                    :max="musicStore.duration"
                    :step="1"
                    color="primary"
                    track-color="grey-7"
                    @update:model-value="seekTo"
                    class="progress-slider"
                  />
                </div>

                <!-- 控制按钮 -->
                <div class="control-buttons">
                  <q-btn
                    flat
                    round
                    icon="shuffle"
                    :color="musicStore.playMode === 'random' ? 'primary' : 'grey-5'"
                    @click="musicStore.togglePlayMode"
                  />
                  
                  <q-btn
                    flat
                    round
                    icon="skip_previous"
                    size="lg"
                    :disable="!musicStore.canPlayPrevious"
                    @click="musicStore.previousSong"
                  />
                  
                  <q-btn
                    round
                    :icon="musicStore.isPlaying ? 'pause' : 'play_arrow'"
                    color="primary"
                    size="xl"
                    @click="musicStore.togglePlay"
                    class="main-play-btn mars-glow"
                  />
                  
                  <q-btn
                    flat
                    round
                    icon="skip_next"
                    size="lg"
                    :disable="!musicStore.canPlayNext"
                    @click="musicStore.nextSong"
                  />
                  
                  <q-btn
                    flat
                    round
                    :icon="repeatIcon"
                    :color="isRepeatMode ? 'primary' : 'grey-5'"
                    @click="musicStore.togglePlayMode"
                  />
                </div>

                <!-- 音量控制 -->
                <div class="volume-section">
                  <q-icon name="volume_up" class="volume-icon" />
                  <q-slider
                    v-model="musicStore.volume"
                    :max="1"
                    :step="0.01"
                    color="primary"
                    track-color="grey-7"
                    @update:model-value="musicStore.setVolume"
                    class="volume-slider"
                  />
                  <span class="volume-value">{{ Math.round(musicStore.volume * 100) }}%</span>
                </div>
              </div>
            </div>

            <!-- 空状态 -->
            <div v-else class="empty-player">
              <q-icon name="music_note" size="xl" color="grey-5" />
              <h4>请选择一首歌曲开始播放</h4>
              <p>从左侧播放列表中选择你喜欢的歌曲</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useMusicStore, PlayMode, type Song } from '@/stores/music'

const musicStore = useMusicStore()

// 计算属性
const totalDuration = computed(() => {
  const total = musicStore.playlist.reduce((sum, song) => sum + song.duration, 0)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  return `${minutes}m`
})

const isRepeatMode = computed(() => 
  musicStore.playMode === PlayMode.REPEAT || musicStore.playMode === PlayMode.REPEAT_ALL
)

const repeatIcon = computed(() => {
  switch (musicStore.playMode) {
    case PlayMode.REPEAT:
      return 'repeat_one'
    case PlayMode.REPEAT_ALL:
      return 'repeat'
    default:
      return 'repeat'
  }
})

// 方法
const playSong = (song: Song, index: number) => {
  musicStore.playSong(song, index)
}

const playAll = () => {
  if (musicStore.playlist.length > 0) {
    musicStore.playSong(musicStore.playlist[0], 0)
  }
}

const shufflePlaylist = () => {
  musicStore.playMode = PlayMode.RANDOM
}

const seekTo = (value: number | null) => {
  if (value === null) return
  musicStore.seekTo(value)
}

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// 生命周期
onMounted(() => {
  // 确保播放列表已初始化
  if (musicStore.playlist.length === 0) {
    musicStore.initPlaylist()
  }
})
</script>

<style lang="sass" scoped>
.music-page
  min-height: 100vh
  background: linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #16213e 100%)

.container
  max-width: 1200px
  margin: 0 auto
  padding: 0 20px

// 页面头部
.page-header
  padding: 40px 0
  border-bottom: 1px solid rgba(74, 144, 226, 0.2)

.header-content
  display: flex
  justify-content: space-between
  align-items: center
  
  @media (max-width: 768px)
    flex-direction: column
    gap: 20px
    text-align: center

.page-title
  font-size: 32px
  color: white
  margin: 0 0 8px 0
  background: linear-gradient(45deg, #4a90e2, #ffd700)
  -webkit-background-clip: text
  -webkit-text-fill-color: transparent
  background-clip: text

.page-subtitle
  font-size: 16px
  color: #b0b0b0
  margin: 0

.header-stats
  display: flex
  gap: 32px

.stat-item
  text-align: center

.stat-number
  font-size: 24px
  font-weight: 700
  color: #4a90e2

.stat-label
  font-size: 12px
  color: #b0b0b0
  margin-top: 4px

// 主内容
.main-content
  padding: 40px 0

.content-layout
  display: grid
  grid-template-columns: 1fr 400px
  gap: 40px
  
  @media (max-width: 1024px)
    grid-template-columns: 1fr
    gap: 30px

// 播放列表
.playlist-section
  background: rgba(26, 26, 46, 0.6)
  border-radius: 16px
  padding: 24px
  border: 1px solid rgba(74, 144, 226, 0.2)

.section-header
  display: flex
  justify-content: space-between
  align-items: center
  margin-bottom: 20px
  
  h3
    color: white
    margin: 0
    font-size: 20px

.playlist-controls
  display: flex
  gap: 8px

.song-list
  max-height: 600px
  overflow-y: auto

.song-item
  border-radius: 8px
  margin: 0 0 8px 0
  transition: all 0.3s ease
  
  &:hover
    background: rgba(74, 144, 226, 0.1)
    
  &.current-song
    background: rgba(74, 144, 226, 0.2)
    border-left: 3px solid #4a90e2

.song-status
  min-width: 40px

.playing-indicator
  display: flex
  align-items: center
  justify-content: center

.equalizer-animation
  animation: equalizer 1s ease-in-out infinite alternate

.song-index
  color: #b0b0b0
  font-size: 14px
  text-align: center

.song-cover
  width: 48px
  height: 48px
  border-radius: 6px
  position: relative
  
  .cover-play-btn
    position: absolute
    top: 0
    left: 0
    right: 0
    bottom: 0
    background: rgba(0, 0, 0, 0.6)
    display: flex
    align-items: center
    justify-content: center
    opacity: 0
    transition: opacity 0.3s ease
    border-radius: 6px
    
.song-item:hover .cover-play-btn
  opacity: 1

.song-title
  color: white
  font-weight: 500

.song-meta
  color: #b0b0b0
  font-size: 12px

.song-tags
  margin-top: 4px

.tag-chip
  margin-right: 4px

.song-duration
  color: #b0b0b0
  font-size: 12px

.song-actions
  opacity: 0
  transition: opacity 0.3s ease

.song-item:hover .song-actions
  opacity: 1

// 播放器区域
.player-section
  position: sticky
  top: 20px
  height: fit-content

.current-player
  background: rgba(26, 26, 46, 0.8)
  border-radius: 16px
  padding: 32px
  border: 1px solid rgba(74, 144, 226, 0.2)
  text-align: center

.player-cover
  margin-bottom: 24px

.cover-image
  width: 240px
  height: 240px
  border-radius: 50%
  margin: 0 auto
  transition: transform 0.3s ease
  box-shadow: 0 20px 40px rgba(74, 144, 226, 0.3)
  position: relative
  
  &.rotating
    animation: rotate 20s linear infinite

.cover-center
  position: absolute
  top: 50%
  left: 50%
  transform: translate(-50%, -50%)
  width: 40px
  height: 40px
  background: radial-gradient(circle, #1a1a2e 30%, #4a90e2 70%)
  border-radius: 50%

.player-info
  margin-bottom: 32px

.current-title
  color: white
  margin: 0 0 8px 0
  font-size: 24px
  font-weight: 600

.current-artist
  color: #b0b0b0
  margin: 0 0 4px 0
  font-size: 18px
  font-weight: 400

.current-album
  color: #888
  margin: 0 0 16px 0
  font-size: 14px

.current-tags
  display: flex
  justify-content: center
  gap: 8px
  flex-wrap: wrap

// 播放控制
.player-controls
  .progress-section
    margin-bottom: 24px
    
  .time-info
    display: flex
    justify-content: space-between
    margin-bottom: 8px
    color: #b0b0b0
    font-size: 12px
    
  .progress-slider
    margin: 0

.control-buttons
  display: flex
  justify-content: center
  align-items: center
  gap: 16px
  margin-bottom: 24px

.main-play-btn
  transition: all 0.3s ease
  
  &:hover
    transform: scale(1.05)

.volume-section
  display: flex
  align-items: center
  gap: 12px
  
  .volume-icon
    color: #b0b0b0
    
  .volume-slider
    flex: 1
    
  .volume-value
    color: #b0b0b0
    font-size: 12px
    min-width: 40px
    text-align: right

// 空状态
.empty-player
  background: rgba(26, 26, 46, 0.4)
  border-radius: 16px
  padding: 60px 32px
  text-align: center
  border: 2px dashed rgba(74, 144, 226, 0.3)
  
  h4
    color: #b0b0b0
    margin: 16px 0 8px 0
    
  p
    color: #888
    margin: 0
    font-size: 14px

// 动画
@keyframes rotate
  from
    transform: rotate(0deg)
  to
    transform: rotate(360deg)

@keyframes equalizer
  0%
    transform: scaleY(1)
  100%
    transform: scaleY(1.5)

// 响应式
@media (max-width: 768px)
  .content-layout
    grid-template-columns: 1fr
    
  .player-section
    position: static
    
  .cover-image
    width: 200px
    height: 200px
    
  .current-title
    font-size: 20px
    
  .current-artist
    font-size: 16px
</style>