<template>
	<div class="feedback-container">
		<div class="feedback-btn">新建问题反馈</div>

		<div class="feedback-des-container">
			<div class="feedback-des-title">我的反馈</div>
			<div class="feedback-des-content">反馈问题处理事件</div>
		</div>
	</div>
</template>

<script>
export default {
	name: "FeedbackPage",
	components: {},
	data() {
		return {}
	},
	methods: {
		onRedirect(url) {
			if (window.Android && typeof window.Android.onEvent === 'function') {
				// 触发自定义事件
				window.Android.onEvent('openBrowser', JSON.stringify({url: url}));
			} else {
				window.open(url, '_blank');
			}
		}
	}
}
</script>

<style scoped>
.feedback-container {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 8px;
}

.feedback-btn{
	background-color: var(--primary-color);
	width: fit-content;
	color: white;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 8px 12px;
	border-radius: 4px;
	cursor: pointer;
	font-size: 22px;
}

.feedback-des-container{
	display: flex;
	flex-direction: column;
	width: 100%;
	align-items: start;
}
.feedback-des-title{
	font-size: 24px;
	color: var(--white-color);
}
</style>