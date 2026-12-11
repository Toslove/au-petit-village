import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  products: Product[] = [];
  search: string = '';
  sortOrder: string = '';

  constructor(private productsService: ProductsService) {
    this.products = this.productsService.getProducts();
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.search = input.value;
  }

  onSort(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.sortOrder = select.value;
  }
}