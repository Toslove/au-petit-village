import { Component } from '@angular/core';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  history: string;

  constructor(private productsService: ProductsService) {
    this.history = this.productsService.getCompanyHistory();
  }
}