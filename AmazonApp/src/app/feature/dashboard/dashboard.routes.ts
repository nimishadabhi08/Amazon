import { Routes } from "@angular/router";
import { authGuard } from "../../core/guards/auth.guard";
import { adminGuard } from "../../core/guards/admin.guard";

export const dashboardRoutes:Routes=[
  
    {
        path:'user',
        canActivate:[authGuard],
        loadComponent:()=>import('./user-dashboard/user-dashboard.component').then(m=>m.UserDashboardComponent)
    },  {
        path:'admin',
        canActivate:[adminGuard],
        loadComponent:()=>import('./admin-dashboard/admin-dashboard.component').then(m=>m.AdminDashboardComponent)
    }
];