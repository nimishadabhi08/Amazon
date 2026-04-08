import { Injectable } from '@angular/core';
import { cart } from '../Models/cart.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
 private api="https://localhost:7024/api/cart"
 
  private cartCount=new BehaviorSubject<number>(0);
  cartcount$=this.cartCount.asObservable();
 constructor(private http:HttpClient) { }
 getCart():Observable<cart[]>{
  return this.http.get<cart[]>(`${this.api}/getcart`);
 }
 addtocart(productId:number,quantity:number):Observable<cart>{
  return this.http.post<cart>(`${this.api}/add`,
    {
     productId:productId,
     quantity:quantity
    }
  );
 }
UpdateCart(cartId:number,quantity:number){
  return this.http.put<cart>(`${this.api}/update`,{
    cartId,quantity 
  });
}
removeCart(cartId:number){
return this.http.delete(`${this.api}/removeCart`,{body:cartId})
}
 
setCartCount(count:number){
this.cartCount.next(count);
}






}
