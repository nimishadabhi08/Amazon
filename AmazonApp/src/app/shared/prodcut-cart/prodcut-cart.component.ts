import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-prodcut-cart',
  imports: [],
  templateUrl: './prodcut-cart.component.html',
  styleUrl: './prodcut-cart.component.css'
})
export class ProdcutCartComponent {
@Input() product:any;
}
