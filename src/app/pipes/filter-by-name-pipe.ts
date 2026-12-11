import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product';

@Pipe({
  name: 'filterByName',
  standalone: false
})
export class FilterByNamePipe implements PipeTransform {

  transform(products: Product[], search: string): Product[] {

    if (!products) {
      return [];
    }

    if (!search || !search.trim()) {
      return products;
    }

    const normalize = (value: string): string => {
      return value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
    };

    return products.filter(product =>
      normalize(product.name).includes(normalize(search))
    );
  }
}