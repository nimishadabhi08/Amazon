import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () => import('./feature/auth/auth.routes').then(m => m.authRoutes)
    },
    {
        path: '',
        loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
        children:[
            {
                path:'',
                redirectTo:'products',
                pathMatch:'full'
            },
            {
                path:'products',
                loadChildren:()=>import('./feature/products/product.routes').then(m=>m.productsRoutes)
            },
            {
                path:'userdashboard',
                canActivate:[authGuard],
                loadComponent:()=>import('./feature/dashboard/user-dashboard/user-dashboard.component').then(m=>m.UserDashboardComponent)
            }
        ]
    },
    {path:'**',redirectTo:'products'}

];
