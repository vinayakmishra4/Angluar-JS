import { Component } from '@angular/core';

@Component({
  selector: 'app-product-details-component',
  templateUrl: './product-details-component.component.html',
  styleUrls: ['./product-details-component.component.css']
})
export class ProductDetailsComponentComponent
{
    products =
    {
      productName: 'Samsung Galaxy S25',
      brand: 'Samsung',
      price: '₹79,999',
      originalPrice: '₹89,999',
      stock: 10,
      rating: 4.5,
      reviews: 1250,
      category: 'Smartphone'
    };
}
