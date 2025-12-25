<template>
  <view class="container">
    <view class="title">欢迎使用 UniApp</view>
    <view class="description">
      这是一个使用 uniboot 创建的 UniApp 项目模板
    </view>
    <button class="btn" @click="handleClick">开始使用</button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: 'Hello UniApp'
    };
  },
  onLoad() {
    console.log('页面加载');
  },
  methods: {
    handleClick() {
      uni.showToast({
        title: '欢迎使用 UniApp!',
        icon: 'success'
      });
    }
  }
};
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 20px;
}

.description {
  font-size: 14px;
  color: #666;
  text-align: center;
  margin-bottom: 30px;
}

.btn {
  background-color: #007AFF;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 40px;
  font-size: 16px;
}
</style>
