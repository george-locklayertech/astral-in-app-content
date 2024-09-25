<template>
	<div></div>
</template>
<script>
export default {
	name: "FaqPage",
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

</style>