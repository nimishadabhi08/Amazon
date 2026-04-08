import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { JitCompilerFactory } from '@angular/platform-browser-dynamic';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  prodcutId: any;
  products: any;
  constructor(private router: ActivatedRoute, private productservice: ProductService,private cartService:CartService) { }
  ngOnInit() {
    debugger
    this.prodcutId = this.router.snapshot.paramMap.get('id');
    this.productservice.getById(this.prodcutId).subscribe(res => {
      this.products = res;
    })
  }
  addToCart(){
    debugger
    this.cartService.addtocart(this.products.id,1).subscribe(()=>{
      alert("Add to Cart");  
    })
  }
}
// bit bucket
// git github
// Jira
// Jenkins   