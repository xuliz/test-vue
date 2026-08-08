<template>
    <div align="center">
        <span class="title">春夜喜雨</span><br /><br />
        {{ userRoute.params.author }}<br /><br />
        <span class="STYLE2">好雨知时节，当春乃发生。<br /><br />
        随风潜入夜，润物细无声。<br /><br />
        野径云俱黑，江船火独明。<br /><br />
        晓看红湿处，花重锦官城。</span><br /><br />
    </div>
</template>
<script setup>
	import {useRoute} from 'vue-router'
	const userRoute=useRoute()
</script>


