import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { MainComponent } from './main/main.component';
import { ProductDetailsComponentComponent } from './main/product-details-component/product-details-component.component';
import { ProductGalleryComponentComponent } from './main/product-gallery-component/product-gallery-component.component';
import { ProductOptionsComponentComponent } from './main/product-options-component/product-options-component.component';
import { QuantitySelectorComponentComponent } from './main/quantity-selector-component/quantity-selector-component.component';
import { PriceSummaryComponentComponent } from './main/price-summary-component/price-summary-component.component';
import { CouponComponentComponent } from './main/coupon-component/coupon-component.component';
import { CartComponentComponent } from './main/cart-component/cart-component.component';
import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    MainComponent,
    ProductDetailsComponentComponent,
    ProductGalleryComponentComponent,
    ProductOptionsComponentComponent,
    QuantitySelectorComponentComponent,
    PriceSummaryComponentComponent,
    CouponComponentComponent,
    CartComponentComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
