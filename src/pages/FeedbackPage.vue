<template>
	<div class="feedback-container">
		<div class="feedback-btn">新建问题反馈</div>

		<div class="feedback-des-container">
			<div class="feedback-des-title">我的反馈</div>
			<div class="feedback-des-content">反馈问题处理时间：10:00~23:00（中国区时间），我们将 尽快回复您，请耐心等待，稍安勿躁。</div>
		</div>
		<div class="feedback-empty-container">
			<img class="feedback-empty-icon" src="../assets/empty.svg" alt="empty">
			<div class="feedback-empty-text">空</div>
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
	padding: 16px;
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
	line-height: 1;
}

.feedback-des-container{
	display: flex;
	flex-direction: column;
	width: 100%;
	align-items: start;
	margin-top: 16px;
	border-bottom: 1px solid rgba(230, 213, 184, 1);
}
.feedback-des-title{
	font-size: 24px;
	color: var(--white-color);
	padding-bottom: 4px;
}
.feedback-des-content{
	font-size: 16px;
	color: rgba(230, 213, 184, 0.8);
	text-align: start;
	padding-bottom: 8px;
}

.feedback-empty-icon{
	opacity: 0.8;
	width: 70%;
}
.feedback-empty-container{
	display: flex;
	flex-direction: column;
	align-items: center;
	margin: 16px 0;
}

.feedback-empty-text{
	font-size: 22px;
	color: rgba(230, 213, 184, 0.8);
}
</style>