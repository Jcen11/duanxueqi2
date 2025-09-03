import { createApp } from 'vue'
import App from '@/App.vue'
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import router from '@/router'
import { createPinia } from 'pinia'
import '@/assets/less/index.less'
const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
