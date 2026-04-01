import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/people/:id',
      name: 'person-detail',
      component: () => import('../views/PersonDetailView.vue'),
      props: true,
    },
  ],
})

export default router
