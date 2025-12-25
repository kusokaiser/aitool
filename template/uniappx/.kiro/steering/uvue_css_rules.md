---
inclusion: always
---

# uvue CSS (ucss) 规则文档

一套简洁、可执行的 CSS 规则，用于在 **uni-app x** 开发中编写 **uvue** 文件的样式。

------------------------------------------------------------------------

## 1. 概述

uvue 使用一个受限的 CSS 子集，称为 **ucss**。
它确保在 **App（原生）、Web 和小程序** 之间保持一致的行为。

核心特性：
- **仅支持类选择器**
- **不支持样式继承**
- **Flex 优先布局**
- **跨平台 CSS 重置**
- **原生端可预测渲染**

------------------------------------------------------------------------

## 2. 选择器规则

### 允许使用

- **仅限类选择器**

```css
.container { padding: 16px; }
.title { font-size: 18px; }
```

### 禁止使用

| 类型 | 示例 |
|------|------|
| 标签选择器 | `view {}` |
| ID 选择器 | `#box {}` |
| 属性选择器 | `[type=primary] {}` |
| 伪类选择器 | `:hover`, `:active` |
| 后代选择器 | `.a .b {}` |

### 类名命名规范

允许的字符：

    A–Z a–z 0–9 _ -

------------------------------------------------------------------------

## 3. 继承规则

ucss **不支持** 样式继承。

❌ 错误写法：

```css
.parent { font-size: 20px; color: red; }
```

```vue
<view class="parent">
  <text>文本不会继承父元素样式</text>
</view>
```

✅ 正确写法：

```css
.text { font-size: 20px; color: red; }
```

```vue
<text class="text">你好</text>
```

------------------------------------------------------------------------

## 4. 样式作用域

### App（uvue 原生端）

| 文件 | 作用域 |
|------|--------|
| App.uvue | 全局 |
| 页面 | 页面 + 其子组件 |
| 组件 | 组件内部 |

### 仅 Web 端

Web 端支持 `:deep()` / `::v-deep`。
在 App 端开发时不要使用深度选择器。

------------------------------------------------------------------------

## 5. 布局规则

### Flex 优先

始终指定方向：

```css
.row { display: flex; flex-direction: row; }
.col { display: flex; flex-direction: column; }
```

### 滚动行为

uvue 页面默认**不滚动**。
需要滚动时，使用 `<scroll-view>` 包裹内容：

```vue
<scroll-view style="flex:1">
  <view>内容</view>
</scroll-view>
```

------------------------------------------------------------------------

## 6. 支持的属性（部分）

### 盒模型

- width / height
- padding / margin
- border / border-radius
- box-sizing

### Flexbox 布局

- display: flex
- flex-direction
- justify-content
- align-items
- flex-wrap
- flex / flex-grow / flex-shrink

### 文字排版

- font-size
- font-weight
- line-height
- text-align
- color

### 背景

- background-color
- background-image: url()
- background-size

### 效果

- opacity
- transform
- transition
- box-shadow

------------------------------------------------------------------------

## 7. z-index 规则

- **仅在兄弟元素之间生效**
- 无法跨层级重新排序元素
- 无法提升到不相关祖先元素之上

------------------------------------------------------------------------

## 8. CSS 重置差异（重要）

| 属性 | Web 默认值 | ucss 默认值 |
|------|------------|-------------|
| flex-direction | row | **column** |
| box-sizing | content-box | **border-box** |
| overflow | visible | **hidden** |
| position | static | **relative** |

始终显式设置：

```css
.row { flex-direction: row; }
.scroll { overflow: scroll; }
```

------------------------------------------------------------------------

## 9. 单位与函数

### 支持的单位

`px`, `%`, `rpx`, `vw`, `vh`, `deg`

### 支持的函数

- rgb(), rgba()
- url()
- var()
- env()

示例：

```css
padding-top: env(safe-area-inset-top);
color: var(--primary);
```

------------------------------------------------------------------------

## 10. 最佳实践

1. **仅使用类选择器**
2. 避免依赖样式继承
3. 所有结构性 UI 使用 Flex 布局
4. 可滚动视图使用 `<scroll-view>` 包裹
5. 保持类的职责单一
6. 全局工具类放在 `App.uvue` 中
7. 不要依赖浏览器默认样式

------------------------------------------------------------------------

## 11. 常见陷阱

### 1. 文本不继承容器样式

❌ 错误：

```css
.container { color: red; }
```

✅ 正确：

```css
.text { color: red; }
```

### 2. 缺少 flex-direction

❌ 错误：

```css
.row { display: flex; }
```

✅ 正确：

```css
.row { display: flex; flex-direction: row; }
```

### 3. 页面不滚动

使用：

```vue
<scroll-view style="flex:1">...</scroll-view>
```

------------------------------------------------------------------------

## 12. 推荐项目结构

```
src/
  App.uvue
  pages/
    home/home.uvue
    user/user.uvue
  components/
    card/card.uvue
```

全局工具类示例：

```css
.row { display: flex; flex-direction: row; }
.col { display: flex; flex-direction: column; }
.center { justify-content: center; align-items: center; }
```

------------------------------------------------------------------------

## 结束

本文档定义了 uvue 开发中严格、可预测的 CSS 规则。
