<template>
	<div class="simple-pagination" v-if="totalPages > 1">
		<button class="page-btn" :disabled="currentPage <= 1" @click="changePage(currentPage - 1)">&lt;</button>
		<template v-for="page in visiblePages" :key="page">
			<span v-if="page === '...'" class="page-ellipsis">...</span>
			<button v-else class="page-btn" :class="{ active: page === currentPage }" @click="changePage(page)">{{ page }}</button>
		</template>
		<button class="page-btn" :disabled="currentPage >= totalPages" @click="changePage(currentPage + 1)">&gt;</button>
	</div>
</template>

<script>
export default {
	name: 'SimplePagination',
	props: {
		current: { type: Number, default: 1 },
		pageSize: { type: Number, default: 10 },
		total: { type: Number, default: 0 },
		showSizeChanger: { type: Boolean, default: false },
		showLessItems: { type: Boolean, default: false }
	},
	emits: ['update:current', 'update:pageSize', 'change'],
	computed: {
		currentPage() { return this.current },
		totalPages() { return Math.max(1, Math.ceil(this.total / this.pageSize)) },
		visiblePages() {
			const total = this.totalPages
			const cur = this.currentPage
			if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
			const pages = []
			pages.push(1)
			if (cur > 3) pages.push('...')
			const start = Math.max(2, cur - 1)
			const end = Math.min(total - 1, cur + 1)
			for (let i = start; i <= end; i++) pages.push(i)
			if (cur < total - 2) pages.push('...')
			pages.push(total)
			return pages
		}
	},
	methods: {
		changePage(page) {
			if (page < 1 || page > this.totalPages || page === this.currentPage) return
			this.$emit('update:current', page)
			this.$emit('change', page, this.pageSize)
		}
	}
}
</script>

<style scoped>
.simple-pagination {
	display: flex;
	align-items: center;
	gap: 4px;
	flex-wrap: wrap;
}
.page-btn {
	min-width: 32px;
	height: 32px;
	border: 1px solid #d9d9d9;
	background: transparent;
	color: #fff;
	border-radius: 4px;
	cursor: pointer;
	font-size: 14px;
	padding: 0 6px;
}
.page-btn:hover:not(:disabled):not(.active) {
	border-color: #ff8900;
	color: #ff8900;
}
.page-btn.active {
	border-color: #ff8900;
	color: #ff8900;
	font-weight: bold;
}
.page-btn:disabled {
	opacity: 0.4;
	cursor: not-allowed;
}
.page-ellipsis {
	color: #999;
	padding: 0 4px;
}
</style>
