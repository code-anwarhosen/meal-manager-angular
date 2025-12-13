import { Routes } from '@angular/router';
import { PageNotFound } from './pages/extras/page-not-found/page-not-found';
import { Layout } from './pages/extras/layout/layout';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        loadChildren: () => import('./pages/auth/auth.routes').then(m => m.AuthRoutes)
    },
    {
        path: '',
        component: Layout,
        children: [
            {
                path: 'home',
                loadComponent: () => import('./pages/home/dashboard/dashboard').then(m => m.Dashboard)
            },
            {
                path: 'meals',
                loadComponent: () => import('./pages/meals/track-meals/track-meals').then(m => m.TrackMeals)
            },
            {
                path: 'account',
                loadComponent: () => import('./pages/user/account/account').then(m => m.Account)
            }
        ]
    },
    {
        path: '**',
        component: PageNotFound
    }
];
