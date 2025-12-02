import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MasterService } from '../../services/master-service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{

  loginObj: any = {
    userName: 'admin',
    password: '112233'
  }

  router=inject(Router);


  masterSrv = inject(MasterService)
  loggedUserData:any;
  registerObj: any = {
    "userId": 0,
    "userName": "",
    "emailId": "",
    "fullName": "",
    "role": "admin",
    "createdDate":  new Date(),
    "password": "",
    "projectName": "car_rental",
    "refreshToken": "car_rental_token",
    "refreshTokenExpiryTime": new Date()
  }

  constructor(private http:HttpClient) {
    const localUser=   localStorage.getItem('redBusUser');
    if(localUser != null) {
      this.loggedUserData = JSON.parse(localUser);
    }
  }

  ngOnInit(): void {

  }

  localData={
    "userId": 12473,
    "userName": "mmkkmk",
    "emailId": "testkk@gmail.com",
    "fullName": "Meghkkkanak",
    "role": "Customer",
    "createdDate": "2025-11-21T10:11:33.97Z",
    "password": "1234",
    "projectName": " BusBooking",
    "refreshToken": "car_rental_tokenkkkk",
    "refreshTokenExpiryTime": "2025-11-21T10:11:33.97Z"
}


  onLogin(){
    //https://freeprojectapi.com/api.html
    localStorage.setItem('redBusUser', JSON.stringify(this.localData))
   this.masterSrv.onRegisterUser(this.registerObj).subscribe((res:any)=> {
      //alert("User Registed Successfully!");

      this.loggedUserData =  res.data;
      this.router.navigateByUrl('/dashboard');
    },error=>{
      alert(JSON.stringify(error))
    })
  }

  logoff() {
      localStorage.removeItem('redBusUser')
      this.loggedUserData = undefined;
    }

    // signUp(){
    //     if(this.registerObj.userName=='' || this.registerObj.password=='' || this.registerObj.fullName=='' || this.registerObj.emailId==''){
    //       alert("All fields are required");
    //       return;
    //     }

    //     if(this.registerObj.name===this.loggedUserData?.userName &&
    //       this.registerObj.password===this.loggedUserData?.password){
    //       alert("User logged in Successfully");
    //       this.router.navigateByUrl('/dashboard');
    //     }
    // }




  // isLoginForm: boolean = true;

  // masterSrv = inject(MasterService)
  // loggedUserData:any;
  // registerObj: any = {
  //   "userId": 0,
  //   "userName": "",
  //   "emailId": "",
  //   "fullName": "",
  //   "role": "",
  //   "createdDate":  new Date(),
  //   "password": "",
  //   "projectName": "",
  //   "refreshToken": "",
  //   "refreshTokenExpiryTime": new Date()
  // }

  // constructor() {
  //   const localUser=   localStorage.getItem('redBusUser');
  //   if(localUser != null) {
  //     this.loggedUserData = JSON.parse(localUser);
  //   }
  // }

  // openModel() {
  //   const model = document.getElementById("myModal");
  //   if(model != null) {
  //     model.style.display = 'block'
  //   }
  // }
  // closeModel() {
  //   const model = document.getElementById("myModal");
  //   if(model != null) {
  //     model.style.display = 'none'
  //   }
  // }
  // onRegister() {
  //   this.masterSrv.onRegisterUser(this.registerObj).subscribe((res:any)=> {
  //     alert("User Registed Success");
  //     localStorage.setItem('redBusUser', JSON.stringify(res.data))
  //     this.loggedUserData =  res.data;
  //     this.closeModel()
  //   },error=>{
  //     alert(JSON.stringify(error))
  //   })
  // }

  // logoff() {
  //   localStorage.removeItem('redBusUser')
  //   this.loggedUserData = undefined;
  // }

}
