import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { Quasar } from 'quasar'

// Quasar样式导入
import 'quasar/dist/quasar.css'

// Quasar图标库
import '@quasar/extras/material-icons/material-icons.css'
import '@quasar/extras/material-icons-outlined/material-icons-outlined.css'
import '@quasar/extras/material-icons-round/material-icons-round.css'
import '@quasar/extras/material-icons-sharp/material-icons-sharp.css'
import '@quasar/extras/fontawesome-v6/fontawesome-v6.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

// 配置Quasar
app.use(Quasar, {
  plugins: {}, // 后续可以添加Quasar插件
  config: {
    brand: {
      primary: '#4a90e2',
      secondary: '#1a1a2e',
      accent: '#16213e',
      dark: '#0f0f1e',
      'dark-page': '#121221',
      positive: '#21ba45',
      negative: '#c10015',
      info: '#31ccec',
      warning: '#f2c037'
    }
  }
})

app.use(createPinia())
app.use(router)

app.mount('#app')
