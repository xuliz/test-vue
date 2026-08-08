<template>
    <div align="center">
        <span class="title">登鹳雀楼</span><br /><br />
		{{route.params.dynasty}}&nbsp;&nbsp;{{route.params.author}}<br /><br />
		{{route.query.dynasty}}&nbsp;&nbsp;{{route.query.author}}<br /><br />
        <span>
            白日依山尽<br /><br />
            黄河入海流<br /><br />
            欲穷千里目<br /><br />
            更上一层楼
        </span><br /><br />
    </div>
</template>
<script setup>
	
	
		import { useRoute } from 'vue-router'
		 const route = useRoute()
		 
	
</script>