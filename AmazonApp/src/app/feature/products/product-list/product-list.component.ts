import { Component } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { CommonModule, NgFor } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProdcutCartComponent } from '../../../shared/prodcut-cart/prodcut-cart.component';

@Component({
  selector: 'app-product-list',
  imports: [NgFor,ProdcutCartComponent,CommonModule,RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  product:any[]=[];
  searchTerm:string='';
  constructor(private productSevice:ProductService,private route:ActivatedRoute){

  }
  ngOnInit(){
    debugger
    this.productSevice.getAll().subscribe((res:any)=>{
      this.product=res;
    });
    this.route.queryParams.subscribe(params=>{
      this.searchTerm=params['search']|| '';
      this.loadProducts();
    });
    this
  }
  loadProducts(){
    debugger
    this.productSevice.getAll().subscribe((res:any)=>{
      if(this.searchTerm){
        this.product=res.filter((p:any)=>
          p.name.toLowerCase().replace(/\s+/g,' ').includes(this.searchTerm.toLocaleLowerCase())
        );
      }
      else
      {
        this.product=res;
      }
    })
  }
}
