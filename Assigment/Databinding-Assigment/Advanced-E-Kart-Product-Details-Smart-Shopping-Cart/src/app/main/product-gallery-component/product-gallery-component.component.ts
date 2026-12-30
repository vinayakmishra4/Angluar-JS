import { Component } from '@angular/core';

@Component({
  selector: 'app-product-gallery-component',
  templateUrl: './product-gallery-component.component.html',
  styleUrls: ['./product-gallery-component.component.css']
})
export class ProductGalleryComponentComponent {
  mainImage = 'https://images.samsung.com/is/image/samsung/p6pim/in/2501/gallery/in-galaxy-s25-s931-sm-s931bzscins-thumb-544656310';
  selectedThumbnail = 0;

  thumbnails = [
    {
      src: 'https://images.samsung.com/is/image/samsung/p6pim/in/2501/gallery/in-galaxy-s25-s931-sm-s931bzscins-thumb-544656310',
      alt: 'Samsung Galaxy S25 in Mint'
    },
    {
      src: 'https://m.media-amazon.com/images/I/61tLhXIzMtL._SL1500_.jpg',
      alt: 'Samsung Galaxy S25 in Icyblue'
    },
    {
      src: 'https://m.media-amazon.com/images/I/71pDQ+941HL._SL1500_.jpg',
      alt: 'Samsung Galaxy S25 in Silver Shadow'
    },
    {
      src: 'https://m.media-amazon.com/images/I/81aGUVkeY-L._SL1500_.jpg',
      alt: 'Samsung Galaxy S25 in Mint'
    }
  ];

  selectImage(image: { src: string; alt: string }, index: number): void {
    this.mainImage = image.src;
    this.selectedThumbnail = index;
  }

  nextbutton(): void {
    const nextIndex = (this.selectedThumbnail + 1) % this.thumbnails.length;
    this.selectImage(this.thumbnails[nextIndex], nextIndex);
  }

  pervoiusbutton(): void {
    const previousIndex = (this.selectedThumbnail - 1 + this.thumbnails.length) % this.thumbnails.length;
    this.selectImage(this.thumbnails[previousIndex], previousIndex);
  }

}
