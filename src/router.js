import {createRouter, createWebHistory} from 'vue-router';

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{path: '/', component: () => import('./pages/WebList.vue'), name: 'webList'},
		{path: '/weblist', component: () => import('./pages/WebList.vue'), name: 'webList2'},
		{path: '/payment', component: () => import('./pages/PaymentPage.vue'), name: 'PaymentPage'},
		{path: '/feedback', component: () => import('./pages/FeedbackPage.vue'), name: 'feedback'},
		{path: '/createFeedback', component: () => import('./pages/CreateFeedbackPage.vue'), name: 'createFeedback'},
		{path: '/chat', component: () => import('./pages/ChatPage.vue'), name: 'chat'},
		{path: '/referCodePage', component: () => import('./pages/ReferCodePage.vue'), name: 'referCodePage'},
		{path: '/referenceRecord', component: () => import('./pages/ReferenceRecordPage.vue'), name: 'referenceRecord'},
		{path: '/about', component: () => import('./pages/AboutPage.vue'), name: 'about'},
		{path: '/faq', component: () => import('./pages/FaqPage.vue'), name: 'faq'},
		{
			path: '/:pathMatch(.*)*',
			redirect: '/' // 重定向到默认路径
		}
	]
});

export default router;