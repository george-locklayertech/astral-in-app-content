<template>
	<div class="page-container" v-if="this.canShowContent === true">
		<div class="tab-container">
			<div class="tab-text" :class="{'active': this.currentSelectedTab === 'register'}" @click="this.onTabClicked('register')">注册</div>
			<div class="tab-text" :class="{'active': this.currentSelectedTab === 'dividend'}" @click="this.onTabClicked('dividend')">分红</div>
		</div>
		<div v-if="this.currentSelectedTab === 'register'" class="dividend-list-container">
			<a-pagination v-model:current="this.referencePage" v-model:pageSize="this.referencePageSize"
			              :total="this.referenceCount" @change="onReferencePageChanged" style="padding: 0.8em 0;"
			              :showSizeChanger="false"/>
			<div v-for="item in this.referenceList" :key="item.item" class="dividend-container">
				<div class="dividend-email">{{ item.referToEmail }}</div>
				<div class="dividend-buy-time">注册时间：{{ this.formatTimeString(item.createTimestamp * 1000) }}</div>
			</div>
		</div>
		<div v-else-if="this.currentSelectedTab === 'dividend'" class="dividend-list-container">
			<a-pagination v-model:current="this.dividendPage" v-model:pageSize="this.dividendPageSize"
			              :total="this.dividendCount" @change="onDividendPageChanged" style="padding: 0.8em 0;"
			              :showSizeChanger="false"/>
			<div v-for="item in this.dividendList" :key="item.item" class="dividend-container">
				<div class="dividend-email">{{ item.buyerUserEmail }}</div>
				<div class="dividend-buy-time">分红时间：{{ this.formatTimeString(item.timestamp * 1000) }}</div>
				<div class="dividend-time-amount">分红时长：{{ item.receiveDuration / (24 * 3600) }}天</div>
				<div class="dividend-usdt-amount">分红USDT：{{  (item.receiveUSDT / 100).toFixed(2)}}</div>
				<div class="dividend-received" v-if="item.isReceived === true">已领取</div>
			</div>
		</div>
	</div>
	<div class="page-container" v-else>
		参数错误
	</div>
</template>
<script>
import {hideLoading, postRequestAsync, showLoading, verifyTicketSessionId} from "@/utils/methods";
import {timezone} from "@/utils/constants";
const moment = require('moment-timezone')
export default {
	name: "ReferenceRecordPage",
	components: {},
	data() {
		return {
			canShowContent: true,
			ticketSessionId: null,
			currentSelectedTab: 'register',
			dividendList: [],
			referenceList: [],
			dividendPage: 1,
			referencePage: 1,
			dividendCount: 0,
			referenceCount: 0,
			referencePageSize: 10,
			dividendPageSize: 10
		}
	},
	async mounted() {
		await this.initPage()
		await this.getDividendRecord()
		await this.getReferenceRecord()
	},
	methods: {
		async initPage() {
			if (window.Android && typeof window.Android.onEvent === 'function') {
				window.Android.onEvent('showLoading', JSON.stringify({tag: 'verifyTicketSessionId'}));
			} else {
				showLoading()
			}
			try {
				this.ticketSessionId = this.$route.query.id;
				if (!this.ticketSessionId) {
					this.canShowContent = false
				} else {
					const isSessionValid = await verifyTicketSessionId(this.ticketSessionId)
					if (isSessionValid === false) {
						this.canShowContent = false
					}
				}
			} catch (e) {
				console.log(e.message)
			} finally {
				if (window.Android && typeof window.Android.onEvent === 'function') {
					window.Android.onEvent('hideLoading', JSON.stringify({tag: 'verifyTicketSessionId'}));
				} else {
					hideLoading()
				}
			}

		},
		async getDividendRecord() {
			if (window.Android && typeof window.Android.onEvent === 'function') {
				window.Android.onEvent('showLoading', JSON.stringify({tag: 'getDividendRecord'}))
			} else {
				showLoading()
			}
			const response = await postRequestAsync('reference/getReferDividendRecords', {
				ticketSessionId: this.ticketSessionId,
				page: this.dividendPage
			})
			if (response && response?.code === 200) {
				this.dividendList = response.msg.dividendRecords
				this.dividendCount = response.msg.count
			}
			if (window.Android && typeof window.Android.onEvent === 'function') {
				window.Android.onEvent('hideLoading', JSON.stringify({tag: 'getDividendRecord'}))
			} else {
				hideLoading()
			}
		},
		async getReferenceRecord () {
			if (window.Android && typeof window.Android.onEvent === 'function') {
				window.Android.onEvent('showLoading', JSON.stringify({tag: 'getReferenceRecord'}))
			} else {
				showLoading()
			}
			const response = await postRequestAsync('reference/getReferRegisterRecord', {
				ticketSessionId: this.ticketSessionId,
				page: this.referencePage
			})
			if (response && response?.code === 200) {
				this.referenceList = response.msg.referenceRecords
				this.referenceCount = response.msg.count
			}
			if (window.Android && typeof window.Android.onEvent === 'function') {
				window.Android.onEvent('hideLoading', JSON.stringify({tag: 'getReferenceRecord'}))
			} else {
				hideLoading()
			}
		},
		formatTimeString(timestamp) {
			return moment(parseInt(timestamp)).tz(timezone).format('YYYY-MM-DD');
		},
		onTabClicked(selected) {
			this.currentSelectedTab = selected
		},
		async onDividendPageChanged() {
			await this.getDividendRecord()
		},
		async onReferencePageChanged() {
			await this.getReferenceRecord()
		}
	}
}
</script>
<style scoped>
.tab-container {
	display: flex;
	flex-direction: row;
}

.tab-text {
	color: rgba(255, 137, 0, 0.4);
	font-size: 1.6em;
	padding: 0 0.2em;
	border-bottom: 1px solid rgba(255, 137, 0, 0.4);
}

.tab-text.active {
	color: var(--primary-color);
	border-bottom: 1px solid rgba(255, 137, 0, 1) !important;
}

.dividend-container{
	width: 100%;
	padding: 0.4em;
	box-sizing: border-box;
	border-bottom: 1px solid var(--primary-color);
	margin-bottom: 0.6em;
}

.dividend-email{
	color: var(--primary-color);
	font-size: 1.6em;
	width: 100%;
	text-align: start;
	line-height: 1;
	margin-bottom: 0.3em;
}

.dividend-list-container{
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
}

.dividend-buy-time{
	color: var(--white-color);
	text-align: start;
	font-size: 1.4em;
	line-height: 1;
	margin-bottom: 0.3em;
}

.dividend-time-amount{
	color: var(--white-color);
	text-align: start;
	font-size: 1.4em;
	line-height: 1;
	margin-bottom: 0.3em;
}

.dividend-usdt-amount{
	color: var(--white-color);
	text-align: start;
	font-size: 1.4em;
	line-height: 1;
	margin-bottom: 0.3em;
}

.dividend-received{
	color: var(--primary-color);
	text-align: end;
	font-size: 1.4em;
	line-height: 1;
	margin-top: 0.3em;
}
</style>