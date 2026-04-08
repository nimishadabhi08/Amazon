import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';

export const productsRoutes: Routes = [
    {
        path:'',
        loadComponent:()=>import('./product-list/product-list.component').then(m=>m.ProductListComponent)
    },
    {
        path:':id',
        loadComponent:()=>import('./product-details/product-details.component').then(m=>m.ProductDetailsComponent)
    }
];