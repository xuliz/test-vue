<template>
    <div class="top">唐诗欣赏</div>
    <div>Hello World</div>
    <div class="menu">
        <!-- 声明路由链接 ，通过传递to来指定链接-->
        <router-link to="/hxos?author=贺知章">回乡偶书</router-link>
        <router-link to="/cyxy/杜甫">春夜喜雨</router-link>
        <!-- <router-link to="/dgql/唐/王之涣">登鹳雀楼</router-link> -->
		<router-link :to="{name:'dgql',params:{dynasty:'唐',author:'王之涣'}}">登鹳雀楼</router-link><br><br>
		<button @click="dgqlClick">登鹳雀楼</button>
    </div>
	<div class="search">
		请输入关键词：<input type="text">
		<input type="button" value="搜索">
	</div>
    <div class="main">
        <!-- 路由占位符,可以理解为路由出口，即路由匹配的组件将渲染在这里 -->
        <router-view></router-view>
    </div>
</template>
<script setup>
	import {useRouter,useRoute} from 'vue-router'
	const userRouter=useRouter()
	const dgqlClick=()=>{
		userRouter.push({
			path:'/dgql2',
			query:{
				dynasty:'唐',
				author:'测试'
			}
		})
	}
</script>
<style>
    .top{height:120px;border-bottom:1px solid gray;text-align: center;line-height:120px;
      font-size:30px;font-weight:bold;background: yellow;color:#333;}
    .menu{width:1000px;height:100px;background-color: lightgray;margin:5px auto;}
    .menu a{display: block;float:left;height:30px;padding-left:10px;padding-right:10px;text-align: center;
      line-height: 30px;text-decoration: none;}
      /* 默认路由链接高亮显示样式 */
      .router-link-active{color:red;}
      /* 自定义路由链接高亮显示样式 */
      .router-current{background-color: green;color:yellow;}
    .menu a:hover{background-color: goldenrod;border-radius: 2px;}
    .main{width:1000px;min-height:600px;border:1px solid lightgray;margin:10px auto;padding-top:10px;}
	.main div{font-size:20px;}
	.title{font-size:22px;font-weight: bold;}
	p{padding-left:20px;padding-right:20px;}
	p:first-child{border-top:1px dotted gray;}
	.search{width:1000px;margin-left:auto;margin-right:auto;}
</style>