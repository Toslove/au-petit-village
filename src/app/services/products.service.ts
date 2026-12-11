import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { PRODUCTS } from '../data/products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private products: Product[] = PRODUCTS;

  getProducts(): Product[] {
    return [...this.products];
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getCompanyHistory(): string {
    return 'Au petit village est une entreprise artisanale spécialisée dans la création de figurines inspirées des aventures d’Astérix et Obélix. Elle souhaite transmettre la passion de cet univers à travers des créations faites main.';
  }
}