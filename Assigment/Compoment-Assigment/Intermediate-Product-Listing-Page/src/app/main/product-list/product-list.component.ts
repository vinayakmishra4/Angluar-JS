import { Component } from '@angular/core';
import { Prodcut} from 'src/app/models/product';


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products: Prodcut[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      image: '🎧',
      description: 'Enjoy music and podcasts with convenient wireless audio.',
      originalPrice: 2999,
      sellingPrice: 1999,
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      name: 'Smart Watch',
      image: '⌚',
      description: 'Track your daily activity and check the time at a glance.',
      originalPrice: 4999,
      sellingPrice: 3499,
      rating: 4.2,
      inStock: true
    },
    {
      id: 3,
      name: 'Running Shoes',
      image: '👟',
      description: 'Comfortable shoes for running, training, and everyday wear.',
      originalPrice: 3499,
      sellingPrice: 2499,
      rating: 4.6,
      inStock: false
    },
    {
      id: 4,
      name: 'Laptop Bag',
      image: '🎒',
      description: 'Carry your laptop and daily essentials wherever you go.',
      originalPrice: 1999,
      sellingPrice: 1299,
      rating: 4.3,
      inStock: true
    },
    {
      id: 5,
      name: 'Bluetooth Speaker',
      image: '🔊',
      description: 'Enjoy your favorite audio through a compact Bluetooth speaker.',
      originalPrice: 2499,
      sellingPrice: 1799,
      rating: 4.1,
      inStock: true
    },
    {
      id: 6,
      name: 'Gaming Mouse',
      image: '🖱️',
      description: 'Get responsive control for gaming and everyday computer use.',
      originalPrice: 1499,
      sellingPrice: 999,
      rating: 4.7,
      inStock: false
    }
  ];
}
