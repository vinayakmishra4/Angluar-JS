import { Component } from '@angular/core';

@Component({
  selector: 'app-sreach',
  templateUrl: './sreach.component.html',
  styleUrls: ['./sreach.component.css']
})
export class SreachComponent
{

  searchText = '';

  // use for the event binding 
  // updatesreach(event:any)
  // {
  //    this.searchText=event.target.value;
  // }
  
}
