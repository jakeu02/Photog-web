import { createApp } from 'vue'
import App from './App.vue'
import './assets/tailwind.css';

import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.mount('#app')

// init AOS after mount
AOS.init({
  duration: 1000,   // animation duration
  easing: 'ease-out-cubic',
  once: true        // animation happens only once
})
