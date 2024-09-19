<template>
	<div class="page-container">
		<div class="create-feedback-title">请选择反馈的问题类型</div>
		<div class="create-feedback-sub-title">准确详细的反馈将优先回复，信息不全/不准确的工单将不予回复。</div>
		<hr>
		<div class="breadcrumb-container" v-if="this.stepFlow.length>0">
			<div v-for="(item, index) in this.stepFlow" :key="item.item" class="breadcrumb-item">
				<div class="breadcrumb-label">{{item.label}}</div>
				<img src="../assets/right-arrow-small.svg" class="breadcrumb-divider" v-if="index < this.stepFlow.length -1"  alt="arrow"/>
			</div>
		</div>
		<div class="topic-list-container">
			<div v-for="item in this.getCurrentTopicList" :key="item.key" class="feedback-topic-card" @click="onTopicClicked(item)">
				<div class="feedback-topic-label">{{item.label}}</div>
				<img src="../assets/right-arrow.svg" alt="right arrow">
			</div>
		</div>
		<p v-if="this.getCurrentSelectedItem && this.getCurrentSelectedItem?.solution" class="feedback-topic-solution">
			{{this.getCurrentSelectedItem.solution}}
		</p>
		<div v-if="this.getCurrentSelectedItem && this.getCurrentSelectedItem?.additional" class="feedback-topic-description">
			{{this.getCurrentSelectedItem.additional}}
		</div>
		<textarea v-if="this.getCurrentSelectedItem && !this.getCurrentSelectedItem.next" placeholder="请在此输入反馈信息" rows="5"/>

		<div class="feedback-add-attachments" v-if="this.showSubmit()">
			<div class="feedback-add-attachments-label">添加图片：</div>

			<div class="upload-btn-container" @click="this.onUploadImage" v-if="this.inUploadingImage === false">
				<img class="upload-btn-container-image" src="../assets/plus_white.svg" alt="plus">
				<div class="upload-btn-container-text">点击添加</div>
			</div>

			<div class="upload-progress-bar-container" v-if="this.inUploadingImage === true">
				<div class="upload-progress-text">正在上传 {{this.uploadingProgressPercentage}}%</div>
				<div class="upload-progress-bar-bg">
					<div class="upload-progress-bar" :style="this.getProgressBarStyle()"/>
				</div>
			</div>

			<input type="file" ref="fileInput" @change="handleFileChange" style="display: none" accept="image/png, image/jpeg">
		</div>

		<div class="feedback-btn-container" v-if="this.stepFlow.length > 0">
			<div class="feedback-last-step" @click="onLastStep()">上一步</div>
			<div class="feedback-submit-btn" v-if="this.showSubmit()">提交</div>
		</div>
	</div>
</template>
<script>

import {questionTree} from "@/utils/constants";
import {showToast, uploadFile} from "@/utils/methods";

export default {
	name: "CreateFeedbackPage",
	components: {},
	mounted() {
		this.ticketImageList = []
		this.ticketId = null
	},
	data() {
		return {
			stepFlow: [],
			ticketImageList: [],
			inUploadingImage: false,
			uploadingProgressPercentage: 0
		}
	},
	computed: {
		getCurrentSelectedItem () {
			if (!Array.isArray(this.stepFlow) || this.stepFlow.length === 0) {
				return null
			}
			return this.stepFlow[this.stepFlow.length -1]
		},
		getCurrentTopicList () {
			if (!Array.isArray(this.stepFlow) || this.stepFlow.length === 0) {
				return questionTree
			}
			return this.stepFlow[this.stepFlow.length -1].next
		}
	},
	methods: {
		getProgressBarStyle() {
			return {
				'width': this.uploadingProgressPercentage + '%'
			}
		},
		onTopicClicked(item) {
			if (!this.stepFlow) {
				this.stepFlow = []
			}
			this.stepFlow.push(item)
		},
		onLastStep() {
			this.stepFlow.pop();
		},
		showSubmit () {
			if (!Array.isArray(this.stepFlow) || this.stepFlow.length === 0) {
				return false
			}

			return !this.getCurrentSelectedItem.next;

		},
		onUploadImage() {
			if (this.ticketImageList.length >= 4) {
				showToast('达到工单图片上传上限')
				return
			}
			this.$refs.fileInput.click();
		},
		async handleFileChange(event) {
			const file = event.target.files[0];
			if (file) {
				const formData = new FormData();
				formData.append('file', file);
				formData.append('ticketId', this.ticketId);
				this.inUploadingImage = true
				await uploadFile('airport/ticket/uploadImage', formData, this.updateUploadImageInProgress, this.updateUploadImageSuccess, this.updateUploadImageFailed)
			}
		},
		updateUploadImageInProgress(percentage) {
			this.uploadingProgressPercentage = percentage
		},
		updateUploadImageSuccess(data) {
			showToast('上传成功')
			this.inUploadingImage = false
			if (data?.msg?.ticketId) {
				this.ticketId = data?.msg?.ticketId
			}
			if (data?.msg?.imageUrlList) {
				this.ticketImageList = data?.msg?.imageUrlList
			}
		},
		updateUploadImageFailed() {
			showToast('上传失败')
			this.inUploadingImage = false
		}
	}
}
</script>
<style scoped>
.create-feedback-title {
	font-size: 24px;
	color: rgba(230, 213, 184, 1);
	text-align: start;
	padding-bottom: 8px;
	width: 100%;
}

.create-feedback-sub-title{
	color: #E45826;
	font-size: 16px;
	width: 100%;
	text-align: start;
}
hr {
	border: none;
	height: 1px;
	background-color: rgba(230, 213, 184, 1);
	margin: 20px 0;
	width: 100%;
}
.feedback-topic-card{
	font-size: 16px;
	color: rgba(230, 213, 184, 1);
	padding: 8px;
	border: 1px solid rgba(230, 213, 184, 1);
	border-radius: 4px;
	text-align: start;
	background-color: rgba(230, 213, 184, 0.2);
	margin: 8px 0;
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
}
.topic-list-container{
	display: flex;
	flex-direction: column;
	width: 100%;
}

.feedback-topic-label{
	line-height: 1;
}
.breadcrumb-container{
	width: 100%;
	text-align: start;
	margin-bottom: 12px;
	display: flex;
	flex-wrap: wrap;
}
.breadcrumb-item{
	width: fit-content;
	color: rgba(230, 213, 184, 1);
	font-size: 12px;
	display: flex;
	flex-direction: row;
	align-items: center;
}

.breadcrumb-divider{
	width: 16px;
}

.feedback-topic-description{
	width: 100%;
	text-align: start;
	color: rgba(230, 213, 184, 1);
	white-space: pre-wrap;
}

.feedback-topic-solution{
	width: 100%;
	text-align: start;
	color: rgba(230, 213, 184, 1);
	font-size: 16px;
	white-space: pre-wrap;
}

textarea{
	width: 100%;
	background-color: transparent;
	border: 1px solid rgba(230, 213, 184, 1);
	border-radius: 4px;
	margin-top: 8px;
	font-size: 16px;
	color: rgba(230, 213, 184, 1);
}

/* Styling the placeholder */
textarea::placeholder {
	color: #ff6b6b; /* Change placeholder color */
	font-style: italic; /* Make placeholder italic */
	opacity: 0.7; /* Adjust opacity */
}

/* For older browsers */
textarea::-webkit-input-placeholder { /* Chrome/Opera/Safari */
	color: rgba(230, 213, 184, 0.8);
	font-style: italic;
	opacity: 0.7;
}
textarea::-moz-placeholder { /* Firefox 19+ */
	color: rgba(230, 213, 184, 0.8);
	font-style: italic;
	opacity: 0.7;
}
textarea:-ms-input-placeholder { /* IE 10+ */
	color: rgba(230, 213, 184, 0.8);
	font-style: italic;
	opacity: 0.7;
}
textarea:-moz-placeholder { /* Firefox 18- */
	color: rgba(230, 213, 184, 0.8);
	font-style: italic;
	opacity: 0.7;
}

.feedback-btn-container{
	width: 100%;
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	margin-top: 16px;
}
.feedback-last-step{
	color: rgba(230, 213, 184, 1);
	font-size: 18px;
	line-height: 1;
	padding: 4px 8px;
	border: 1px solid rgba(230, 213, 184, 1);
	border-radius: 4px;
}

.feedback-submit-btn{
	color: var(--background-color);
	font-size: 18px;
	line-height: 1;
	padding: 4px 8px;
	border: 1px solid rgba(230, 213, 184, 1);
	border-radius: 4px;
	background-color: rgba(230, 213, 184, 1);
}

.breadcrumb-label{
	width: fit-content;
	display: inline-block;
	white-space: nowrap;
	line-height: 1;
}

.feedback-add-attachments{
	display: flex;
	flex-direction: column;
	width: 100%;
	margin-top: 8px;
}

.feedback-add-attachments-label{
	color: rgba(230, 213, 184, 1);
	font-size: 16px;
	width: 100%;
	text-align: start;
}

.upload-btn-container-image{
	width: 32px;
}

.upload-btn-container-image-uploaded{
	max-width: 100%;
	max-height: 100%;
}

.upload-btn-container {
	border: 1px solid #E6D5B8;
	width: 96px;
	height: 96px;
	margin: 0.6em 0;
	border-radius: 0.2em;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	padding: 0.4em;
	box-sizing: border-box;
}

.upload-btn-container-text{
	color: #E6D5B8;
	font-size: 14px;
}

.upload-progress-bar-container{
	display: flex;
	width: 100%;
	flex-direction: column;
	align-items: center;
}

.upload-progress-text{
	color: #E6D5B8;
}

.upload-progress-bar-bg{
	width: 100%;
	height: 5px;
	background-color: #695b44;
	position: relative;
}

.upload-progress-bar{
	position: absolute;
	top: 0;
	left: 0;
	background-color: #E6D5B8;
	height: 5px;
}

</style>