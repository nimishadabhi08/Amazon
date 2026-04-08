import { product } from "./product.model";

export interface cart{
    id:number;
    productId:number;
    name:string;
    quantity:number;
    price:number;
    imageUel:string;
}
