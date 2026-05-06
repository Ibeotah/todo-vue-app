import { createRouter, createWebHistory } from 'vue-router'
import homeView from '@/views/homeView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
 routes: [
    {
      path: '/',
      name: 'home',
      component: homeView
    },
    {
      path: '/todo/:id',
      name: 'todo-details',
    
      component: () => import('@/views/todoDetails.vue')
    },
    {
      path: '/test-error',
      name: 'test-error',
      component: () => import('@/components/buggyComponent.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/notFound.vue')
    }
  ]
})

export default router
