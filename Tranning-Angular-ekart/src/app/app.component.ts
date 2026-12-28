// Import the Component decorator from Angular's core package.
// It is used to define an Angular component.
import { Component } from '@angular/core';

// The @Component decorator provides configuration
// information (metadata) about the component.
@Component({

  // Defines the custom HTML tag used to display this component.
  // Example: <app-root></app-root>
  selector: 'app-root',

  // Specifies the path of the HTML template file.
  // This file defines the user interface of the component.
  templateUrl: './app.component.html',

  // Specifies the CSS files used to style the component.
  // Multiple CSS files can be provided in this array.
  styleUrls: ['./app.component.css']

})

// Defines the component class.
// The export keyword allows other files to import this class.
// This class contains the data and logic of the component.
export class AppComponent
{
  // Declares a property named 'title' with a string value.
  // This property can be displayed in the HTML template
  // using interpolation: {{ title }}
  title = 'Tranning-Angular-ekart';
}