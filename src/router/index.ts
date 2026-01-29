import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@pages/Index.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@pages/Dashboard.vue')
    },
    {
      path: '/product',
      name: 'prodcut',
      component: () => import('@/pages/Inbox.vue')
    },
    {
      path: '/portfolio',
      name: 'portfolio',
      component: () => import('@pages/Portfolio.vue')
    },
    {
      path: '/order',
      name: 'order',
      component: () => import('@pages/Team.vue')
    },
    {
      path: '/customer',
      name: 'customer',
      component: () => import('@/pages/EducationDev.vue')
    },
  ]
})

export default router
