//引入createRouter和createWebHashHistory函数
import {createRouter,createWebHashHistory} from 'vue-router'
//引入路由组件
import Cyxy from '../components/b13/cyxy.vue'
import Hxos from '../components/b13/hxos.vue'
import Dgql from '../components/b13/dgql.vue'
// 创建路由实例router
const router=createRouter({
    // 通过History属性指定路由的工作模式
    history:createWebHashHistory(),
    //自定义高亮路由显示
    linkActiveClass:'router-current',
    //通过routes数组指定路由规则
    routes:[
        {path:'/',redirect:'/hxos'},   //路由重定向
        {path:'/cyxy',component:Cyxy},
        {path:'/hxos',component:Hxos},
        {path:'/dgql',component:Dgql}
    ]
});
export default router  //导出路由