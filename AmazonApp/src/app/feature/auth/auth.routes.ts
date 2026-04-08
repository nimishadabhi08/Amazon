import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { AuthlandingPageComponent } from "./authlanding-page/authlanding-page.component";

export const authRoutes:Routes=[
    {
        path:'',
        component:AuthlandingPageComponent,
    },
    {
        path:'login',
        loadComponent:()=>import('./login/login.component').then(m=>m.LoginComponent)
    },
     {
        path:'register',
        loadComponent:()=>import('./register/register.component').then(m=>m.RegisterComponent)
    }
];