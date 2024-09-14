import {createRouter, createWebHistory} from 'vue-router';
import WebListPage from './pages/WebList.vue';

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{path: '/', component: WebListPage, name: 'webList'},
		{path: '/weblist', component: WebListPage, name: 'webList'},
		{
			path: '/:pathMatch(.*)*',
			redirect: '/' // 重定向到默认路径
		}
	]
});

export default router;