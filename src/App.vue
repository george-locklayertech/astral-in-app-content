<template>
	<router-view></router-view>
</template>

<script>

export default {
  name: 'App',
  components: {

  }
}
</script>

<style>
:root {
	--primary-color: #FF8900;
	--background-color: #1f1f35;
	--white-color: rgb(230, 213, 184);
	--red-color: #e45826;
}
#app {
	font-family: Avenir, Helvetica, Arial, sans-serif;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
	text-align: center;
	color: #2c3e50;
	height: 100%;
	overflow-y: auto;
}
body {
	margin: 0;
	position: fixed;
	top: 0;
	right: 0;
	left: 0;
	bottom: 0;
	background-color: var(--background-color);;
}

.page-container {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 16px;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
}
</style>
