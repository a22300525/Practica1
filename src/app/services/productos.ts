import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { Product } from '../models/producto';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID); 
  getAll(): Observable<Product[]> {
    
    if (!isPlatformBrowser(this.platformId)) return of([]);

    return this.http.get('/productos.xml', { responseType: 'text' }).pipe(
      map((xmlText) => this.parseXml(xmlText))
    );
  }

  private parseXml(xmlText: string): Product[] {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');

    if (doc.getElementsByTagName('parsererror').length > 0) return [];

    return Array.from(doc.getElementsByTagName('producto')).map((node) => ({
      id:          Number(node.getAttribute('id')),
      name:        this.getText(node, 'nombre'),
      price:       Number(this.getText(node, 'precio')),
      imageUrl:    this.getText(node, 'imagen'),
      category:    this.getText(node, 'categoria'),
      description: this.getText(node, 'descripcion'),
      inStock:     this.getText(node, 'disponible') === 'true',
    }));
  }

  private getText(parent: Element, tag: string): string {
    return parent.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
  }
}