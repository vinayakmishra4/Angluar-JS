import { Component } from '@angular/core';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent
{
    // Rating number
    Rating:number=5;
    OringlStock:number=1;
    selectedCoupon:string='';

    //product details
    product=
    {

      // Product ID
      ProductID:'	PROD101',
      // Product Name
      ProductName:'boAt Rockerz Plus 550',
      //Brand
      Brand:'boAt',
      //Category
      Category:'Electronics',
      //Original Price
      OriginalPrice:5990,
      //Discount
      Discount:54,
      //Stock
      Stock:10,
      //ProductRating
      ProductRating:4.5,
      //WhislistStatus
      WishlistStatus:'Not Added'
      
    }

    // Coupun on buy
    Coupondetails=
    {
      SAVE100:
      {
        discount:100,
        freeDelivery:true
      },
      SAVE200:
      {
        discount:200,
        freeDelivery:true
      },
      FREEDEL:
      {
        discount:0,
        freeDelivery:true
      }
    }

    //Image colour
    productimage=
    {

      //Black
      BlackPsyche:'https://www.boat-lifestyle.com/cdn/shop/files/Artboard2_2f1c3080-19b9-4db1-89c7-14c3da3919e3_700x.png?v=1755688075',
      // Green
      GreenMilitia:'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_07fcce5a-decc-4950-80ef-a0327a4c0c33_700x.png?v=1755688410',
      //White
      WhitePrism:'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_42a13559-95ab-481c-bb9c-65df2f66df36_700x.png?v=1755688361',
      //Blue
      BluePsyche:'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_87e67095-f0c0-4209-80ef-c0ecae7f28b5_700x.png?v=1755688361'

    }

    //Discounted price
    getDiscountredprice()
    {

      return Math.round
      (
        (this.product.OriginalPrice)-((this.product.OriginalPrice*this.product.Discount)/100)
      )

    }

    //product Discount
    getProductDiscout()
    {

      return Math.round
      (
        (this.product.OriginalPrice*this.product.Discount)/100
      )
    
    }

    // Increase prodcut Quntatiy
    productincrease()
    {
      this.OringlStock++;
    }
    
    // Increase prodcut Quntatiy
    productdecrease()
    {
      this.OringlStock--;
    }

    applyCoupon(coupon:string,event:Event)
    {
      const checkbox = event.target as HTMLInputElement;

      this.selectedCoupon = checkbox.checked ? coupon : '';
    }
    removecoupon()
    {
      this.selectedCoupon = '';
    }

    // Delivery on the Discount
    discountdevilery() : number
    {
      if (this.selectedCoupon)
      {
        const coupon = this.Coupondetails[
          this.selectedCoupon as keyof typeof this.Coupondetails
        ];

        if (coupon.freeDelivery)
        {
          return 0;
        }
      }

      return this.getDiscountredprice() > 3000 ? 100 : 0;
    }

    getCouponDiscount(): number
    {
      if (!this.selectedCoupon)
      {
        return 0;
      }

      const coupon = this.Coupondetails[
        this.selectedCoupon as keyof typeof this.Coupondetails
      ];

      return coupon.discount;
    }

    getSubtotal(): number
    {
      return this.OringlStock * this.getDiscountredprice();
    }

    getFinalPayableAmount(): number
    {
      return this.getSubtotal() + this.discountdevilery() - this.getCouponDiscount();
    }

    getTotalSavings(): number
    {
      const productSavings = this.OringlStock * this.getProductDiscout();
      const standardDelivery = this.getDiscountredprice() > 3000 ? 100 : 0;
      let deliverySavings = 0;

      if (this.selectedCoupon)
      {
        const coupon = this.Coupondetails[
          this.selectedCoupon as keyof typeof this.Coupondetails
        ];

        if (coupon.freeDelivery)
        {
          deliverySavings = standardDelivery;
        }
      }

      return productSavings + this.getCouponDiscount() + deliverySavings;
    }

    // Toggle employee status
    toggleEmployeeStatus(): void
    {
      this.product.WishlistStatus =
        this.product.WishlistStatus === 'Added' ? 'Not Added' : 'Added';
    }

}
