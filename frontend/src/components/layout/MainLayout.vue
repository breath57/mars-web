<template>
  <q-layout view="lHh Lpr lFf">
    <!-- 头部导航栏 -->
    <q-header elevated class="mars-header">
      <q-toolbar>
        <!-- 移动端菜单按钮 -->
        <q-btn
          v-if="$q.screen.lt.md"
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
          class="q-mr-sm"
        />

        <!-- Logo和标题 -->
        <q-avatar class="q-mr-md">
          <q-icon name="album" size="md" color="primary" />
        </q-avatar>
        
        <q-toolbar-title class="mars-title">
          <span class="text-h6">火星音乐宇宙</span>
          <div class="text-caption text-grey-4">华晨宇专属音乐体验</div>
        </q-toolbar-title>

        <!-- 桌面端导航菜单 -->
        <div v-if="$q.screen.gt.sm" class="desktop-nav q-gutter-md">
          <q-btn
            flat
            label="首页"
            icon="home"
            to="/"
            :class="{ 'text-primary': $route.path === '/' }"
          />
          <q-btn
            flat
            label="音乐"
            icon="library_music"
            to="/music"
            :class="{ 'text-primary': $route.path === '/music' }"
          />
          <q-btn
            flat
            label="视频"
            icon="video_library"
            to="/videos"
            :class="{ 'text-primary': $route.path === '/videos' }"
          />
          <q-btn
            flat
            label="图片"
            icon="photo_library"
            to="/gallery"
            :class="{ 'text-primary': $route.path === '/gallery' }"
          />
          <q-btn
            flat
            label="社区"
            icon="people"
            to="/community"
            :class="{ 'text-primary': $route.path === '/community' }"
          />
        </div>

        <!-- 搜索框 -->
        <q-input
          v-if="$q.screen.gt.xs"
          v-model="searchQuery"
          placeholder="搜索歌曲、专辑..."
          dark
          standout
          dense
          class="search-input q-ml-md"
          style="min-width: 200px"
        >
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
          <template v-slot:append>
            <q-icon 
              v-if="searchQuery"
              name="clear" 
              @click="searchQuery = ''"
              class="cursor-pointer"
            />
          </template>
        </q-input>

        <!-- 用户菜单 -->
        <q-btn-dropdown
          flat
          dense
          no-caps
          icon="account_circle"
          class="q-ml-md"
        >
          <q-list>
            <q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon name="person" />
              </q-item-section>
              <q-item-section>个人中心</q-item-section>
            </q-item>
            
            <q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon name="favorite" />
              </q-item-section>
              <q-item-section>我的收藏</q-item-section>
            </q-item>
            
            <q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon name="settings" />
              </q-item-section>
              <q-item-section>设置</q-item-section>
            </q-item>
            
            <q-separator />
            
            <q-item clickable v-close-popup>
              <q-item-section avatar>
                <q-icon name="help" />
              </q-item-section>
              <q-item-section>帮助</q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
      </q-toolbar>
    </q-header>

    <!-- 左侧抽屉 (移动端) -->
    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      :width="280"
      :breakpoint="768"
      bordered
      class="mars-drawer"
    >
      <q-scroll-area class="fit">
        <!-- 抽屉头部 -->
        <div class="drawer-header q-pa-md text-center">
          <q-avatar size="60px" class="q-mb-sm">
            <q-icon name="album" size="lg" color="primary" />
          </q-avatar>
          <div class="text-h6 text-white">火星音乐宇宙</div>
          <div class="text-caption text-grey-4">华晨宇的音乐世界</div>
        </div>

        <q-separator class="q-mb-md" />

        <!-- 导航菜单 -->
        <q-list padding>
          <q-item
            clickable
            v-ripple
            :to="'/'"
            exact
            class="nav-item"
          >
            <q-item-section avatar>
              <q-icon name="home" />
            </q-item-section>
            <q-item-section>
              <q-item-label>首页</q-item-label>
              <q-item-label caption>发现精彩内容</q-item-label>
            </q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :to="'/music'"
            class="nav-item"
          >
            <q-item-section avatar>
              <q-icon name="library_music" />
            </q-item-section>
            <q-item-section>
              <q-item-label>音乐播放</q-item-label>
              <q-item-label caption>享受音乐时光</q-item-label>
            </q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :to="'/videos'"
            class="nav-item"
          >
            <q-item-section avatar>
              <q-icon name="video_library" />
            </q-item-section>
            <q-item-section>
              <q-item-label>视频专区</q-item-label>
              <q-item-label caption>MV和现场演出</q-item-label>
            </q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :to="'/gallery'"
            class="nav-item"
          >
            <q-item-section avatar>
              <q-icon name="photo_library" />
            </q-item-section>
            <q-item-section>
              <q-item-label>图片画廊</q-item-label>
              <q-item-label caption>精美图片欣赏</q-item-label>
            </q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :to="'/community'"
            class="nav-item"
          >
            <q-item-section avatar>
              <q-icon name="people" />
            </q-item-section>
            <q-item-section>
              <q-item-label>粉丝社区</q-item-label>
              <q-item-label caption>与花花一起互动</q-item-label>
            </q-item-section>
          </q-item>

          <q-separator class="q-my-md" />

          <!-- 快捷功能 -->
          <q-item-label header class="text-grey-4">
            快捷功能
          </q-item-label>

          <q-item clickable v-ripple class="nav-item">
            <q-item-section avatar>
              <q-icon name="favorite" color="red" />
            </q-item-section>
            <q-item-section>
              <q-item-label>我的收藏</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-badge color="red" text-color="white" :label="favoriteCount" />
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple class="nav-item">
            <q-item-section avatar>
              <q-icon name="history" />
            </q-item-section>
            <q-item-section>
              <q-item-label>播放历史</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple class="nav-item">
            <q-item-section avatar>
              <q-icon name="download" />
            </q-item-section>
            <q-item-section>
              <q-item-label>离线下载</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <!-- 主内容区域 -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- 底部音乐播放器 -->
    <q-footer v-if="musicStore.currentSong" elevated class="mars-footer">
      <MiniPlayer />
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useMusicStore } from '@/stores/music'
import MiniPlayer from '@/components/player/MiniPlayer.vue'

const $route = useRoute()
const musicStore = useMusicStore()

// 响应式数据
const leftDrawerOpen = ref(false)
const searchQuery = ref('')
const favoriteCount = ref(12) // 示例收藏数量

// 方法
const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style lang="sass" scoped>
.mars-header
  background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%)
  backdrop-filter: blur(10px)
  border-bottom: 1px solid rgba(74, 144, 226, 0.2)

.mars-title
  .text-h6
    background: linear-gradient(45deg, #4a90e2, #ffd700)
    -webkit-background-clip: text
    -webkit-text-fill-color: transparent
    background-clip: text
    font-weight: bold

.desktop-nav
  .q-btn
    transition: all 0.3s ease
    border-radius: 8px
    
    &:hover
      background: rgba(74, 144, 226, 0.1)
      transform: translateY(-2px)

.search-input
  .q-field__control
    border-radius: 20px
    background: rgba(255, 255, 255, 0.1)
    
  .q-field__native
    color: white
    
  .q-placeholder
    color: rgba(255, 255, 255, 0.7)

.mars-drawer
  background: linear-gradient(180deg, #1a1a2e 0%, #0f0f1e 100%)
  
.drawer-header
  background: rgba(74, 144, 226, 0.1)
  border-radius: 0 0 20px 20px

.nav-item
  border-radius: 12px
  margin: 4px 8px
  transition: all 0.3s ease
  
  &:hover
    background: rgba(74, 144, 226, 0.1)
    transform: translateX(8px)
    
  &.q-router-link--exact-active
    background: rgba(74, 144, 226, 0.2)
    color: #4a90e2
    
    .q-icon
      color: #4a90e2

.mars-footer
  background: linear-gradient(90deg, #1a1a2e 0%, #16213e 100%)
  backdrop-filter: blur(10px)
  border-top: 1px solid rgba(74, 144, 226, 0.2)

// 响应式样式
@media (max-width: 767px)
  .search-input
    min-width: 120px !important
</style>