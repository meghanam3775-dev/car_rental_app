import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-change-detection',
  imports: [],
  templateUrl: './change-detection.html',
  styleUrl: './change-detection.css',
  //changeDetection: ChangeDetectionStrategy.Default
  changeDetection:ChangeDetectionStrategy.OnPush

})
export class ChangeDetection implements OnInit{

 userList:any[]=[];

 http=inject(HttpClient);

 constructor(private changeDetRef: ChangeDetectorRef){}

  ngOnInit(): void {
    this.getUsers();
  }

  getRecord(){
 //even with empty method we will be able to get the value as change detection works on events also
  }

  getUsers(){
     this.http.get("https://jsonplaceholder.typicode.com/users").subscribe((res:any)=>{
       this.userList=res;

      //  setTimeout(()=>{
      //  //when used OnPush we manually detect changes
      //  this.changeDetRef.detectChanges();
      //   },1000
      //  );

     });
  }

}
