import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import SimplePagination from './components/SimplePagination.vue';
const app = createApp(App);
import { getServerUrl } from './utils/methods'
import { setupI18n } from './lang/i18n.js'
router.beforeEach(async (to, from, next) => {
	try {
		await getServerUrl()
		next()
	} catch (error) {
		console.error(error)
		next(false)
	}
})

const i18n = setupI18n()

app.use(router); // 使用Vue Router插件
app.component('a-pagination', SimplePagination)
app.config.globalProperties.$t = i18n.t
app.config.globalProperties.$lang = i18n.currentLang

app.mount('#app');
