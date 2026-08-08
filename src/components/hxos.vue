<template>
    <div align="center">
        <span class="title">回乡偶书</span><br /><br />
		{{route.query.author}}--{{route.query.dynasty}}<br /><br />
        少小离家老大回，乡音无改鬓毛衰。<br /><br />
        儿童相见不相识，笑问客从何处来。
    </div>
	<br>
	<p>
		<router-link to="/hxos/yw">译文</router-link>&nbsp;&nbsp;&nbsp;
		<router-link to="/hxos/zs">注释</router-link>&nbsp;&nbsp;&nbsp;
		<router-link to="/hxos/sx">赏析</router-link>
	</p>
	<p>
		<router-view></router-view>		
	</p>
</template>
<script setup>
	import { useRoute } from 'vue-router'
	 const route = useRoute()
</script>

