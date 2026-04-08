import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { product } from '../Models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private api="https://localhost:7024/api/product";
  constructor( private http:HttpClient) { }
getAll(){
  return this.http.get(`${this.api}/productList`);
}
getById(id:number){
  return this.http.get(`${this.api}/${id}`);
}
add(product:product){
  return this.http.post(`${this.api}`,product);
}
}
