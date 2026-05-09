import { createRouter, createWebHistory } from 'vue-router';
import Login from './views/Login.vue';
import Dashboard from './views/Dashboard.vue'; // <-- 1. Tambahkan baris ini

const routes = [
    { 
        path: '/', 
        name: 'Login',
        component: Login 
    },
    { 
        path: '/dashboard',            // <-- 2. Tambahkan blok ini
        name: 'Dashboard',
        component: Dashboard 
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;