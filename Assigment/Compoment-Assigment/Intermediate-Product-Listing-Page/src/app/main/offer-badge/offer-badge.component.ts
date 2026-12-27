import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-offer-badge',
  templateUrl: './offer-badge.component.html',
  styleUrls: ['./offer-badge.component.css']
})
export class OfferBadgeComponent
{

   @Input() originalPrice:number | undefined;
   @Input() sellingPrice:number | undefined; 

   get discountPercentage():number
   {
      if
      (
        this.originalPrice === undefined ||
        this.sellingPrice === undefined ||
        this.originalPrice <= 0 ||
        this.sellingPrice < 0 ||
        this.sellingPrice >= this.originalPrice
      )
      {
        return 0;
      }
      return Math.round(((this.originalPrice-this.sellingPrice)*100/this.originalPrice));
   }
}
