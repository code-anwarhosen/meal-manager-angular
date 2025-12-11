import { Routes } from '@angular/router';
import { PageNotFound } from './pages/extras/page-not-found/page-not-found';
import { Layout } from './pages/extras/layout/layout';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/auth/login/login').then(m => m.Login)
    },
    {
        path: 'signup',
        loadComponent: () => import('./pages/auth/signup/signup').then(m => m.Signup)
    },
    {
        path: '',
        component: Layout,
        children: [
            {
                path: 'home',
                loadComponent: () => import('./pages/home/dashboard/dashboard').then(m => m.Dashboard)
            }
        ]
    },
    {
        path: '**',
        component: PageNotFound
    }
];
