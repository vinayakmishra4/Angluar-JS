import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent
{
  pImage = 'https://easyphones.co.in/cdn/shop/files/Apple_iPhone_13_Pro_Max_-_Refurbished_Blue.png?v=1755514916&width=823';
  name: string = '';
  product = {
    name: 'Iphone 13 Pro',
    price: 999,
    discountedPrice: 8.5,
    color: 'Matte Black',
    instock: 5
  };
  stock: number = 0;

  getDiscountedPrice(): number {
    return this.product.price -
      Math.round(this.product.price * this.product.discountedPrice / 100);
  }

  onNameChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.name = input.value;
  }

  addToCart(): void {
  }

  incrementCartValue(): void {
    this.addtocart();
  }

  decrementCartValue(): void {
    this.removetocart();
  }

  // reduce the qunatity for in the cart
  removetocart():void
  {

    if (this.product.instock > 0 && this.stock > 0)
    {
      this.stock--;
    }
  
  }

  // add the qunatity to the cart
  addtocart():void
  {
    
    if (this.stock < this.product.instock)
    {
      this.stock++;
    }
  
  }

}
