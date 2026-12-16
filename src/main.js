import { createApp } from 'vue'
import '@fontsource-variable/inter'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
import './assets/main.css'
import App from './App.vue'
import { i18n, applyLocale } from './i18n.js'

applyLocale(i18n.global.locale.value)

createApp(App).use(i18n).mount('#app')
