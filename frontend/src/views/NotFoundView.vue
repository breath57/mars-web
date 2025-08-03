<template>
  <q-page class="not-found-page">
    <div class="container">
      <div class="error-content">
        <div class="error-visual">
          <q-icon name="explore_off" size="120px" color="grey-5" />
        </div>
        
        <h1 class="error-title">404</h1>
        <h2 class="error-subtitle">页面未找到</h2>
        <p class="error-description">
          抱歉，您访问的页面不存在或已被移动。
          <br>
          让我们回到火星音乐宇宙继续探索吧！
        </p>
        
        <div class="error-actions">
          <q-btn
            size="lg"
            color="primary"
            label="返回首页"
            icon="home"
            to="/"
            class="action-btn"
          />
          
          <q-btn
            size="lg"
            flat
            color="primary"
            label="音乐播放"
            icon="library_music"
            to="/music"
            class="action-btn"
          />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
// 404页面组件
</script>

<style lang="sass" scoped>
.not-found-page
  min-height: 100vh
  display: flex
  align-items: center
  justify-content: center

.container
  max-width: 600px
  padding: 0 20px

.error-content
  text-align: center

.error-visual
  margin-bottom: 32px

.error-title
  font-size: 72px
  color: #4a90e2
  margin: 0 0 16px 0
  font-weight: 700

.error-subtitle
  font-size: 32px
  color: white
  margin: 0 0 16px 0
  font-weight: 600

.error-description
  font-size: 16px
  color: #b0b0b0
  line-height: 1.6
  margin: 0 0 32px 0

.error-actions
  display: flex
  gap: 16px
  justify-content: center
  
  @media (max-width: 480px)
    flex-direction: column

.action-btn
  min-width: 140px
</style>