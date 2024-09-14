import { createApp } from 'vue'
import App from './App.vue'
import router from './router';

const app = createApp(App);

app.use(router); // 使用Vue Router插件


app.mount('#app');
