import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Product } from '../../models/producto';
import { ProductCard } from '../product-card/product-card';
import { ProductsService } from '../../services/productos';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  private productsService = inject(ProductsService); 

  products = toSignal(this.productsService.getAll(), { initialValue: [] as Product[] });
}