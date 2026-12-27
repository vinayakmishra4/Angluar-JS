import { Component } from '@angular/core';

@Component
({

  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']

})
export class AppComponent
{

  count:number=0;
  title = 'Welcome to My Frist Angluar Project';

  // decrase the count 
  countdec()
  {
    this.count=this.count - 1 ;
  }

  // Increse the count 
  countinc()
  {
    this.count=this.count + 1  
  }  

  // reset the count
  reset()
  {
    this.count=0;
  }
}
