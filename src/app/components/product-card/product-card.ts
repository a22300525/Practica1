import { Component, Input } from '@angular/core';
import { Product } from '../../models/producto';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-product-card', 
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
  
})
export class ProductCard {       
  @Input({required: true}) product!: Product;
}