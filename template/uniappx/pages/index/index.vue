<template>
  <view class="container">
    <view class="title">欢迎使用 UniApp X</view>
    <view class="description">
      这是一个使用 aitool 创建的 UniApp X 扩展版项目模板
    </view>
    <view class="counter">
      <text class="count">计数: {{ count }}</text>
      <view class="btn-group">
        <button class="btn btn-primary" @click="increment">增加</button>
        <button class="btn btn-secondary" @click="decrement">减少</button>
      </view>
    </view>
    <button class="btn btn-success" @click="handleClick">开始使用</button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';

const count = ref<number>(0);

const increment = (): void => {
  count.value++;
};

const decrement = (): void => {
  count.value--;
};

const handleClick = (): void => {
  uni.showToast({
    title: '欢迎使用 UniApp X!',
    icon: 'success'
  });
};

onLoad(() => {
  console.log('页面加载');
});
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

.counter {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
}

.count {
  font-size: 18px;
  color: #333;
  margin-bottom: 15px;
}

.btn-group {
  display: flex;
  gap: 10px;
}

.btn {
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 14px;
  cursor: pointer;
}

.btn-primary {
  background-color: #007AFF;
  color: #fff;
}

.btn-secondary {
  background-color: #6c757d;
  color: #fff;
}

.btn-success {
  background-color: #28a745;
  color: #fff;
  padding: 12px 40px;
  font-size: 16px;
}
</style>
