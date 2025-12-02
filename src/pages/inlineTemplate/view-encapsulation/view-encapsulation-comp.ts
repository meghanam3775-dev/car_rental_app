import { Component,ViewEncapsulation } from '@angular/core';
import { MyButton } from '../my-button/my-button';

@Component({
  selector: 'app-view-encapsulation',
  imports: [MyButton],
  templateUrl: './view-encapsulation-comp.html',
  styleUrl: './view-encapsulation-comp.css',
  encapsulation: ViewEncapsulation.None

})
export class ViewEncapsulationComp {

}
