import { createRouter, createWebHashHistory } from "vue-router";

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
export default router