import { createRouter, createWebHashHistory } from "vue-router";
import { getUserInfo } from "@/api/Login";
import { useUserStore } from "@/store/User";

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        component: () => import('@/views/Login.vue')
    },
    {
        path: '/main',
        component: () => import('@/views/main.vue'),
        children: [
            {
                path: '/financial',
                component: () => import('@/views/Financial.vue')
            },
            {
                path: '/family',
                component: () => import('@/views/user.vue')
            }
        ]

    }
]
const router = createRouter({
    history: createWebHashHistory(),
    routes
})

// 路由守卫
router.beforeEach(async (to, from, next) => {
    // 如果访问登录页面，直接放行
    if (to.path === '/login') {
        next();
        return;
    }

    // 检查是否有token
    const token = localStorage.getItem("token");
    if (!token) {
        // 没有token，重定向到登录页
        next('/login');
        return;
    }

    // 有token，检查用户信息是否已加载
    const userStore = useUserStore();
    if (!userStore.userInfo.user) {
        try {
            // 尝试获取用户信息
            const phone = localStorage.getItem("userPhone");
            if (phone) {
                const userRes = await getUserInfo(phone);
                if (userRes && userRes.result) {
                    userStore.userInfo = userRes.result;
                }
            }
        } catch (error) {
            console.error("获取用户信息失败:", error);
            // 如果获取用户信息失败，清除token并重定向到登录页
            localStorage.removeItem("token");
            localStorage.removeItem("userPhone");
            next('/login');
            return;
        }
    }

    next();
});

export default router