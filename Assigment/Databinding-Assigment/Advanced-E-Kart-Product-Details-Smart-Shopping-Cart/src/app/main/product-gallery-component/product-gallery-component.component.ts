import { Component } from '@angular/core';

@Component({
  selector: 'app-product-gallery-component',
  templateUrl: './product-gallery-component.component.html',
  styleUrls: ['./product-gallery-component.component.css']
})
export class ProductGalleryComponentComponent {
  mainImage = 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=85';

  thumbnails = [
    {
      src: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80',
      alt: 'Samsung Galaxy S25 front view'
    },
    {
      src: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80',
      alt: 'Samsung Galaxy S25 back view'
    },
    {
      src: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80',
      alt: 'Samsung Galaxy S25 side view'
    },
    {
      src: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=300&q=80',
      alt: 'Samsung Galaxy S25 in hand'
    }
  ];

}
