import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './styles/global.css'
import './styles/animations.css'
import { initTheme } from './composables/useTheme'

initTheme()

const app = createApp(App)
app.use(router)
app.mount('#app')
