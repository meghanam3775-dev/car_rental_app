import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AlertComponent } from "../alert-component/alert-component";

@Component({
  selector: 'app-view-content-children',
  imports: [AlertComponent],
  templateUrl: './view-content-children.html',
  styleUrl: './view-content-children.css',
})
export class ViewContentChildren implements OnInit, AfterViewInit {

  //gets a reference to a DOM element
  @ViewChild('amountInput') amountInputRef!: ElementRef;

  //gives you direct access to a child(Alert) component instance
  @ViewChild(AlertComponent) alertComponentInstance!: AlertComponent;


  //to get list of alert components
  @ViewChildren(AlertComponent) alertBoxList!: QueryList<AlertComponent>;




  ngOnInit(): void { }

  constructor() { }

  //A @ViewChild reference becomes available ONLY after the view has been initialized.
  ngAfterViewInit() {
    //ideal place to call the method
    this.readValue();

    setTimeout(() => {
      //to get list of alert components and assign class
      this.alertBoxList.forEach((alertComp, i) => {
        if (i % 2 == 0) {
          alertComp.alertColorClassName = 'alert-danger';
        } else {
          alertComp.alertColorClassName = 'alert-success';
        }
      })
    }, 1000);
  }

  readValue() {
    console.log("ViewChild ElementRef:", this.amountInputRef.nativeElement.value);
    console.log("Read text from alert component:", this.alertComponentInstance.alertTitle);
  }

}
