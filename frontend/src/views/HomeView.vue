<template>
  <q-page class="home-page">
    <!-- Hero区域 -->
    <section class="hero-section">
      <div class="hero-background">
        <div class="hero-particles" />
        <div class="hero-overlay" />
      </div>
      
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            <span class="title-main">火星音乐宇宙</span>
            <span class="title-sub">华晨宇的音乐世界</span>
          </h1>
          
          <p class="hero-description">
            探索华晨宇的音乐宇宙，感受来自火星的声音
            <br>
            每一首歌都是一次星际旅行
          </p>
          
          <div class="hero-actions">
            <q-btn
              size="lg"
              color="primary"
              icon="play_arrow"
              label="开始播放"
              @click="startPlaying"
              class="action-btn primary-btn mars-glow"
            />
            
            <q-btn
              size="lg"
              outline
              color="primary"
              icon="explore"
              label="探索更多"
              @click="exploreMore"
              class="action-btn secondary-btn"
            />
          </div>
        </div>
        
        <!-- 主要专辑封面 -->
        <div class="hero-visual">
          <div class="main-album">
            <q-img
              src="/images/hero-album.jpg"
              class="album-image rotating-slow"
              @click="playMainAlbum"
            >
              <div class="album-overlay">
                <q-icon name="play_arrow" size="xl" color="white" />
              </div>
            </q-img>
            
            <!-- 浮动的小专辑 -->
            <div class="floating-albums">
              <div class="mini-album album-1">
                <q-img src="/images/album-1.jpg" />
              </div>
              <div class="mini-album album-2">
                <q-img src="/images/album-2.jpg" />
              </div>
              <div class="mini-album album-3">
                <q-img src="/images/album-3.jpg" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 滚动提示 -->
      <div class="scroll-hint">
        <q-icon name="keyboard_arrow_down" size="md" class="bounce-animation" />
        <span>向下滚动探索更多</span>
      </div>
    </section>

    <!-- 快速导航 -->
    <section class="quick-nav-section">
      <div class="container">
        <h2 class="section-title">快速导航</h2>
        
        <div class="nav-grid">
          <q-card
            v-for="nav in quickNavItems"
            :key="nav.name"
            :to="nav.route"
            clickable
            class="nav-card"
          >
            <q-card-section class="nav-card-content">
              <q-icon :name="nav.icon" size="xl" :color="nav.color" />
              <h4>{{ nav.title }}</h4>
              <p>{{ nav.description }}</p>
              <div class="nav-stats">
                <span>{{ nav.count }} {{ nav.unit }}</span>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </section>

    <!-- 热门歌曲 -->
    <section class="popular-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">热门歌曲</h2>
          <q-btn
            flat
            label="查看全部"
            icon-right="arrow_forward"
            to="/music"
            class="view-all-btn"
          />
        </div>
        
        <div class="songs-grid">
          <q-card
            v-for="(song, index) in popularSongs"
            :key="song.id"
            clickable
            class="song-card"
            @click="playSong(song, index)"
          >
            <div class="song-rank">{{ index + 1 }}</div>
            
            <q-img
              :src="song.cover"
              class="song-cover"
            >
              <div class="song-overlay">
                <q-icon name="play_arrow" size="lg" color="white" />
              </div>
            </q-img>
            
            <q-card-section class="song-info">
              <h5 class="song-title">{{ song.title }}</h5>
              <p class="song-artist">{{ song.artist }}</p>
              <div class="song-tags">
                <q-chip
                  v-for="tag in song.tags?.slice(0, 2)"
                  :key="tag"
                  :label="tag"
                  size="xs"
                  color="primary"
                  text-color="white"
                />
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </section>

    <!-- 最新动态 -->
    <section class="news-section">
      <div class="container">
        <h2 class="section-title">最新动态</h2>
        
        <div class="news-grid">
          <q-card
            v-for="news in latestNews"
            :key="news.id"
            clickable
            class="news-card"
          >
            <q-img
              :src="news.image"
              class="news-image"
            />
            
            <q-card-section>
              <div class="news-meta">
                <q-chip :label="news.category" size="sm" color="accent" />
                <span class="news-date">{{ formatDate(news.date) }}</span>
              </div>
              
              <h4 class="news-title">{{ news.title }}</h4>
              <p class="news-excerpt">{{ news.excerpt }}</p>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </section>

    <!-- 粉丝互动 -->
    <section class="community-section">
      <div class="container">
        <div class="community-content">
          <div class="community-text">
            <h2 class="section-title">加入火星大家庭</h2>
            <p class="community-description">
              与全世界的花花粉丝一起分享音乐的美好，
              参与互动，收获友谊，感受来自火星的温暖。
            </p>
            
            <div class="community-stats">
              <div class="stat-item">
                <div class="stat-number">{{ communityStats.members }}</div>
                <div class="stat-label">粉丝成员</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">{{ communityStats.posts }}</div>
                <div class="stat-label">动态分享</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">{{ communityStats.interactions }}</div>
                <div class="stat-label">互动次数</div>
              </div>
            </div>
            
            <q-btn
              size="lg"
              color="accent"
              label="立即加入"
              icon="people"
              to="/community"
              class="join-btn"
            />
          </div>
          
          <div class="community-visual">
            <div class="fan-avatars">
              <q-avatar
                v-for="(avatar, index) in fanAvatars"
                :key="index"
                size="60px"
                class="fan-avatar"
                :style="{ '--delay': index * 0.2 + 's' }"
              >
                <q-img :src="avatar" />
              </q-avatar>
            </div>
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMusicStore, type Song } from '@/stores/music'

const router = useRouter()
const musicStore = useMusicStore()

// 快速导航数据
const quickNavItems = ref([
  {
    name: 'music',
    route: '/music',
    icon: 'library_music',
    color: 'primary',
    title: '音乐播放',
    description: '聆听华晨宇的经典作品',
    count: '50+',
    unit: '首歌曲'
  },
  {
    name: 'videos',
    route: '/videos',
    icon: 'video_library',
    color: 'secondary',
    title: '视频专区',
    description: 'MV和现场演出视频',
    count: '30+',
    unit: '个视频'
  },
  {
    name: 'gallery',
    route: '/gallery',
    icon: 'photo_library',
    color: 'accent',
    title: '图片画廊',
    description: '精美图片和写真集',
    count: '200+',
    unit: '张图片'
  },
  {
    name: 'community',
    route: '/community',
    icon: 'people',
    color: 'positive',
    title: '粉丝社区',
    description: '与花花一起互动交流',
    count: '10K+',
    unit: '位粉丝'
  }
])

// 热门歌曲数据（从musicStore获取）
const popularSongs = ref<Song[]>([])

// 最新动态数据
const latestNews = ref([
  {
    id: 1,
    title: '华晨宇新专辑《火星纪元》正式发布',
    excerpt: '时隔两年，华晨宇带着全新的音乐作品回归，展现更加成熟的音乐风格...',
    image: '/images/news-1.jpg',
    category: '新专辑',
    date: new Date('2024-01-15')
  },
  {
    id: 2,
    title: '火星演唱会2024巡回即将开启',
    excerpt: '华晨宇2024年全国巡回演唱会即将启动，首站北京，敬请期待...',
    image: '/images/news-2.jpg',
    category: '演唱会',
    date: new Date('2024-01-10')
  },
  {
    id: 3,
    title: '华晨宇获得年度最佳男歌手奖项',
    excerpt: '在刚刚结束的音乐盛典上，华晨宇凭借出色的音乐作品获得殊荣...',
    image: '/images/news-3.jpg',
    category: '获奖',
    date: new Date('2024-01-05')
  }
])

// 社区统计数据
const communityStats = ref({
  members: '126K',
  posts: '45K',
  interactions: '890K'
})

// 粉丝头像（示例）
const fanAvatars = ref([
  '/images/fan-1.jpg',
  '/images/fan-2.jpg',
  '/images/fan-3.jpg',
  '/images/fan-4.jpg',
  '/images/fan-5.jpg',
  '/images/fan-6.jpg'
])

// 方法
const startPlaying = () => {
  if (musicStore.playlist.length > 0) {
    musicStore.playSong(musicStore.playlist[0], 0)
  }
  router.push('/music')
}

const exploreMore = () => {
  router.push('/music')
}

const playMainAlbum = () => {
  // 播放主打专辑
  startPlaying()
}

const playSong = (song: Song, index: number) => {
  musicStore.playSong(song, index)
}

const formatDate = (date: Date): string => {
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return '昨天'
  if (diffDays < 7) return `${diffDays}天前`
  return date.toLocaleDateString('zh-CN')
}

// 生命周期
onMounted(() => {
  // 从音乐库获取热门歌曲
  popularSongs.value = musicStore.playlist.slice(0, 6)
})
</script>

<style lang="sass" scoped>
.home-page
  min-height: 100vh
  
.container
  max-width: 1200px
  margin: 0 auto
  padding: 0 20px

// Hero区域
.hero-section
  position: relative
  height: 100vh
  display: flex
  align-items: center
  justify-content: center
  overflow: hidden
  
.hero-background
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  
.hero-particles
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  background: url('/images/particles.png') repeat
  animation: float 20s infinite linear
  opacity: 0.1
  
.hero-overlay
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  background: linear-gradient(135deg, rgba(15, 15, 30, 0.8) 0%, rgba(26, 26, 46, 0.6) 50%, rgba(22, 33, 62, 0.8) 100%)

.hero-content
  position: relative
  z-index: 10
  display: flex
  align-items: center
  gap: 80px
  max-width: 1200px
  width: 100%
  padding: 0 20px
  
  @media (max-width: 768px)
    flex-direction: column
    gap: 40px
    text-align: center

.hero-text
  flex: 1
  
.hero-title
  margin: 0 0 24px 0
  
  .title-main
    display: block
    font-size: 48px
    font-weight: 700
    background: linear-gradient(45deg, #4a90e2, #ffd700)
    -webkit-background-clip: text
    -webkit-text-fill-color: transparent
    background-clip: text
    
    @media (max-width: 768px)
      font-size: 36px
      
  .title-sub
    display: block
    font-size: 24px
    color: #b0b0b0
    font-weight: 400
    margin-top: 8px
    
    @media (max-width: 768px)
      font-size: 20px

.hero-description
  font-size: 18px
  color: #d0d0d0
  line-height: 1.6
  margin: 0 0 32px 0
  
  @media (max-width: 768px)
    font-size: 16px

.hero-actions
  display: flex
  gap: 16px
  
  @media (max-width: 768px)
    justify-content: center
    
  @media (max-width: 480px)
    flex-direction: column

.action-btn
  transition: all 0.3s ease
  
  &:hover
    transform: translateY(-2px)
    
.primary-btn
  min-width: 160px
  
.secondary-btn
  min-width: 160px

.hero-visual
  flex: 0 0 auto
  
.main-album
  position: relative
  
.album-image
  width: 300px
  height: 300px
  border-radius: 50%
  cursor: pointer
  transition: all 0.3s ease
  box-shadow: 0 20px 60px rgba(74, 144, 226, 0.3)
  
  &:hover
    transform: scale(1.05)
    box-shadow: 0 25px 80px rgba(74, 144, 226, 0.5)
    
  @media (max-width: 768px)
    width: 250px
    height: 250px

.album-overlay
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  background: rgba(0, 0, 0, 0.4)
  display: flex
  align-items: center
  justify-content: center
  border-radius: 50%
  opacity: 0
  transition: opacity 0.3s ease
  
.album-image:hover .album-overlay
  opacity: 1

.floating-albums
  position: absolute
  top: 0
  left: 0
  right: 0
  bottom: 0
  
.mini-album
  position: absolute
  width: 80px
  height: 80px
  border-radius: 50%
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3)
  
  &.album-1
    top: -20px
    right: -40px
    animation: float-1 6s infinite ease-in-out
    
  &.album-2
    bottom: 20px
    left: -60px
    animation: float-2 8s infinite ease-in-out
    
  &.album-3
    top: 50%
    right: -80px
    animation: float-3 7s infinite ease-in-out

.scroll-hint
  position: absolute
  bottom: 30px
  left: 50%
  transform: translateX(-50%)
  display: flex
  flex-direction: column
  align-items: center
  gap: 8px
  color: #b0b0b0
  font-size: 14px

// 快速导航
.quick-nav-section
  padding: 80px 0
  background: rgba(26, 26, 46, 0.5)
  
.section-title
  text-align: center
  font-size: 32px
  color: white
  margin: 0 0 48px 0
  font-weight: 600

.nav-grid
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))
  gap: 24px
  
.nav-card
  background: linear-gradient(135deg, rgba(74, 144, 226, 0.1), rgba(22, 33, 62, 0.2))
  border: 1px solid rgba(74, 144, 226, 0.2)
  transition: all 0.3s ease
  
  &:hover
    transform: translateY(-8px)
    border-color: rgba(74, 144, 226, 0.5)
    box-shadow: 0 15px 40px rgba(74, 144, 226, 0.2)

.nav-card-content
  text-align: center
  padding: 32px 24px
  
  h4
    color: white
    margin: 16px 0 8px 0
    font-size: 20px
    
  p
    color: #b0b0b0
    margin: 0 0 16px 0
    line-height: 1.5

.nav-stats
  color: #4a90e2
  font-weight: 600

// 热门歌曲
.popular-section
  padding: 80px 0
  
.section-header
  display: flex
  justify-content: space-between
  align-items: center
  margin-bottom: 48px
  
  @media (max-width: 768px)
    flex-direction: column
    gap: 16px

.view-all-btn
  color: #4a90e2
  
.songs-grid
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
  gap: 24px

.song-card
  position: relative
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.6))
  border: 1px solid rgba(74, 144, 226, 0.1)
  transition: all 0.3s ease
  overflow: hidden
  
  &:hover
    transform: translateY(-4px)
    border-color: rgba(74, 144, 226, 0.3)
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3)

.song-rank
  position: absolute
  top: 8px
  left: 8px
  width: 24px
  height: 24px
  background: rgba(74, 144, 226, 0.9)
  color: white
  border-radius: 50%
  display: flex
  align-items: center
  justify-content: center
  font-size: 12px
  font-weight: 600
  z-index: 5

.song-cover
  width: 100%
  height: 200px
  position: relative
  
.song-overlay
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
  
.song-card:hover .song-overlay
  opacity: 1

.song-info
  padding: 16px
  
.song-title
  color: white
  margin: 0 0 4px 0
  font-size: 16px
  font-weight: 500
  
.song-artist
  color: #b0b0b0
  margin: 0 0 8px 0
  font-size: 14px

.song-tags
  display: flex
  gap: 4px
  flex-wrap: wrap

// 最新动态
.news-section
  padding: 80px 0
  background: rgba(22, 33, 62, 0.3)
  
.news-grid
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))
  gap: 24px

.news-card
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.9), rgba(22, 33, 62, 0.7))
  border: 1px solid rgba(74, 144, 226, 0.1)
  transition: all 0.3s ease
  
  &:hover
    transform: translateY(-4px)
    border-color: rgba(74, 144, 226, 0.3)

.news-image
  height: 200px

.news-meta
  display: flex
  align-items: center
  justify-content: space-between
  margin-bottom: 12px
  
.news-date
  font-size: 12px
  color: #b0b0b0

.news-title
  color: white
  margin: 0 0 8px 0
  font-size: 18px
  line-height: 1.4
  
.news-excerpt
  color: #d0d0d0
  margin: 0
  line-height: 1.5
  font-size: 14px

// 社区互动
.community-section
  padding: 80px 0
  
.community-content
  display: flex
  align-items: center
  gap: 60px
  
  @media (max-width: 768px)
    flex-direction: column
    gap: 40px
    text-align: center

.community-text
  flex: 1
  
.community-description
  font-size: 18px
  color: #d0d0d0
  line-height: 1.6
  margin: 0 0 32px 0

.community-stats
  display: flex
  gap: 32px
  margin-bottom: 32px
  
  @media (max-width: 768px)
    justify-content: center

.stat-item
  text-align: center
  
.stat-number
  font-size: 32px
  font-weight: 700
  color: #4a90e2
  
.stat-label
  font-size: 14px
  color: #b0b0b0
  margin-top: 4px

.join-btn
  min-width: 160px

.community-visual
  flex: 0 0 auto
  
.fan-avatars
  position: relative
  width: 200px
  height: 200px
  
.fan-avatar
  position: absolute
  border: 2px solid rgba(74, 144, 226, 0.3)
  animation: float-avatar 4s infinite ease-in-out
  animation-delay: var(--delay)
  
  &:nth-child(1)
    top: 0
    left: 50px
    
  &:nth-child(2)
    top: 40px
    right: 0
    
  &:nth-child(3)
    top: 80px
    left: 0
    
  &:nth-child(4)
    bottom: 80px
    right: 30px
    
  &:nth-child(5)
    bottom: 40px
    left: 60px
    
  &:nth-child(6)
    bottom: 0
    right: 80px

// 动画
@keyframes float
  from
    transform: translateX(-100px)
  to
    transform: translateX(calc(100vw + 100px))

@keyframes float-1
  0%, 100%
    transform: translateY(0px) rotate(0deg)
  50%
    transform: translateY(-20px) rotate(180deg)

@keyframes float-2
  0%, 100%
    transform: translateY(0px) rotate(0deg)
  50%
    transform: translateY(-15px) rotate(-180deg)

@keyframes float-3
  0%, 100%
    transform: translateY(0px) rotate(0deg)
  50%
    transform: translateY(-25px) rotate(180deg)

@keyframes float-avatar
  0%, 100%
    transform: translateY(0px)
  50%
    transform: translateY(-10px)

@keyframes bounce-animation
  0%, 100%
    transform: translateY(0)
  50%
    transform: translateY(-10px)

.bounce-animation
  animation: bounce-animation 2s infinite

@keyframes rotating-slow
  from
    transform: rotate(0deg)
  to
    transform: rotate(360deg)

.rotating-slow
  animation: rotating-slow 30s linear infinite
</style>
