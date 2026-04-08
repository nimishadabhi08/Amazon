import {Routes } from "@angular/router";
import { authGuard } from "../../core/guards/auth.guard";

export const cartRoutes:Routes=[
    {
        path:'',
        canActivate:[authGuard],
        loadComponent:()=>import('./cart-list/cart-list.component').then(m=>m.CartListComponent)
    }
];