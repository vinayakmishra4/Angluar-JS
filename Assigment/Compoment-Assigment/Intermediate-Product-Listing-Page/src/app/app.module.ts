import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { NavigationComponent } from './header/navigation/navigation.component';
import { BannerComponent } from './header/banner/banner.component';
import { FooterComponent } from './footer/footer.component';
import { MainComponent } from './main/main.component';
import { SearchBarComponent } from './header/search-bar/sreach-bar.component';
import { OfferBadgeComponent } from './main/offer-badge/offer-badge.component';
import { CategoryComponent } from './main/category/category.component';
import { ProductListComponent } from './main/product-list/product-list.component';
import { ProductCardComponent } from './main/product-list/product-card/product-card.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    NavigationComponent,
    BannerComponent,
    FooterComponent,
    MainComponent,
    SearchBarComponent,
    OfferBadgeComponent,
    CategoryComponent,
    ProductListComponent,
    ProductCardComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
