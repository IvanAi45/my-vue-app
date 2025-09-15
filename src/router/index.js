import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  { path: '/fire-register', name: 'FireRegister', component: () => import('../views/FirebaseRegisterView.vue') },
  { path: '/fire-login',    name: 'FireLogin',    component: () => import('../views/FirebaseSigninView.vue') },
  { path: '/',              name: 'Home',         component: HomeView },
  { path: '/about',         name: 'About',        component: AboutView },
  { path: '/addbook',       name: 'AddBook',      component: () => import('../views/AddBookView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
