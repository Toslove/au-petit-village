import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product';

@Pipe({
  name: 'sortByPrice',
  standalone: false
})
export class SortByPricePipe implements PipeTransform {

  transform(products: Product[], order: string): Product[] {

    if (!products) {
      return [];
    }

    const sortedProducts = [...products];

    if (order === 'asc') {
      return sortedProducts.sort((a, b) => a.price - b.price);
    }

    if (order === 'desc') {
      return sortedProducts.sort((a, b) => b.price - a.price);
    }

    return sortedProducts;
  }
}