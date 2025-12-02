import { NgClass } from '@angular/common';
import { Component, ContentChild, ElementRef, Input, OnInit } from '@angular/core';


@Component({
  selector: 'app-alert-component',
  imports: [NgClass],
  templateUrl: './alert-component.html',
  styleUrl: './alert-component.css',
})
export class AlertComponent implements OnInit{

  @Input() alertTitle:string='';

  alertColorClassName:string='';


  // @ContentChild : It lets a component get a reference to projected content
  // (an element, directive, or component) that the parent passes inside ng-content

  //access from partent to child component
  @ContentChild('alertIcon') alertIconRef!:ElementRef

  onClose(){
    debugger
    const value=this.alertIconRef.nativeElement.innerText;
    console.log("Value: ",value)
  }


  ngOnInit(): void {
  }

}
