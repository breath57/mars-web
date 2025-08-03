<template>
  <q-page class="about-page">
    <div class="container">
      <div class="about-content">
        <div class="about-header">
          <h1 class="page-title">关于火星音乐宇宙</h1>
          <p class="page-subtitle">华晨宇主题音乐网站</p>
        </div>
        
        <div class="about-sections">
          <q-card class="about-card">
            <q-card-section>
              <h3>项目介绍</h3>
              <p>
                火星音乐宇宙是为华晨宇量身打造的主题音乐网站，
                融合了音乐播放、作品展示、粉丝互动等功能，
                旨在为花花的粉丝们提供一个完整的音乐体验平台。
              </p>
            </q-card-section>
          </q-card>
          
          <q-card class="about-card">
            <q-card-section>
              <h3>技术栈</h3>
              <div class="tech-stack">
                <q-chip label="Vue 3" color="primary" />
                <q-chip label="Quasar" color="secondary" />
                <q-chip label="TypeScript" color="accent" />
                <q-chip label="Pinia" color="positive" />
                <q-chip label="Howler.js" color="info" />
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
// 关于页面组件
</script>

<style lang="sass" scoped>
.about-page
  min-height: 100vh
  padding: 40px 0

.container
  max-width: 800px
  margin: 0 auto
  padding: 0 20px

.about-header
  text-align: center
  margin-bottom: 40px

.page-title
  font-size: 32px
  color: white
  margin: 0 0 8px 0

.page-subtitle
  color: #b0b0b0
  margin: 0

.about-sections
  display: flex
  flex-direction: column
  gap: 20px

.about-card
  background: rgba(26, 26, 46, 0.8)
  border: 1px solid rgba(74, 144, 226, 0.2)

.tech-stack
  display: flex
  gap: 8px
  flex-wrap: wrap
</style>