// Imports the NgModule decorator from Angular's core package.
// It is used to define and configure an Angular module.
import { NgModule } from '@angular/core';

// Imports BrowserModule, which provides the functionality
// required to run an Angular application in a web browser.
import { BrowserModule } from '@angular/platform-browser';
// Enables template-driven forms and two-way data binding.
import { FormsModule } from '@angular/forms';

// Imports AppRoutingModule, which manages application routes
// and navigation between different components.
import { AppRoutingModule } from './app-routing.module';


// Imports AppComponent, which is the root component
// of the Angular application.
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { TopHeaderComponent } from './top-header/top-header.component';
import { TopMenuComponent } from './header/top-menu/top-menu.component';
import { MainMenuComponent } from './header/main-menu/main-menu.component';
import { ProductListComponent } from './product-list/product-list.component';
import { SreachComponent } from './product-list/sreach/sreach.component';

// The @NgModule decorator defines the configuration
// and metadata of an Angular module.
@NgModule
({

  // declarations:
  // Registers non-standalone components, directives, and pipes
  // that belong to this module.
  declarations:
  [

    AppComponent,
     HeaderComponent,
     TopHeaderComponent,
     TopMenuComponent,
     MainMenuComponent,
     ProductListComponent,
     SreachComponent
  
  ],

  // imports:
  // Imports other Angular modules whose functionality
  // is required by this module.
  imports:
  [

    // Provides essential functionality for running
    // the Angular application in a browser.
    BrowserModule,

    // Enables template-driven forms and two-way data binding.
    FormsModule,

    // Provides routing and navigation functionality
    // for the application.
    AppRoutingModule,

  ],

  // providers:
  // Registers dependency injection providers, such as services,
  // that can be used throughout the application.
  // An empty array means no additional providers are registered here.
  providers: [],

  // bootstrap:
  // Specifies the root component that Angular initializes
  // when the application starts.
  bootstrap: [AppComponent]

})

// Defines AppModule, the root module of the application.
// The export keyword allows other files to import this module.
export class AppModule { }