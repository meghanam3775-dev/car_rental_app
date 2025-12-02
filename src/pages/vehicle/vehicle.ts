import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CarModel } from '../../models/car';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicle',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.css',
})
export class Vehicle {

  vendorForm!: FormGroup;
  vendor: CarModel = new CarModel();    // model instance
  vendorList: any[] = [];          // table list
  isEdit: boolean = false;

  http=inject(HttpClient);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    this.getCarRecords();
    this.onUserRegister();
  }

  getCarRecords(){

    this.http.get<any[]>("https://api.freeprojectapi.com/api/BusBooking/getBookedSeats").subscribe((data)=>{
      this.vendorList=data;
    });

    // this.http.get<CarModel[]>("https://api.freeprojectapi.com/api/BusBooking/GetBusVendors")
    // .subscribe((data)=>{
    //   this.vendorList=data;
    //   console.log("Fetched vendor records:", data);
    // });
  }


  registerObj: any = {
    "userId": 0,
    "userName": "mmm",
    "emailId": "mm@gmail.com",
    "fullName": "Mmmm",
    "role": "admin",
    "createdDate":  new Date(),
    "password": "1234",
    "projectName": "Vehicle",
    "refreshToken": "qqqq5",
    "refreshTokenExpiryTime": new Date()
  }

  busObj:any=
  {
    "locationId": 0,
    "locationName": "bglr",
    "code": "554400"
  }


   onUserRegister(){
    this.http.post("https://api.freeprojectapi.com/api/BusBooking/PostBusLocation",
    this.busObj)
    .subscribe((res)=>{
      console.log("User registered successfully:", res);
    });
   }

  onSaveBooking(){
    const formValue = this.vendorForm.value;


     this.http.post("https://projectapi.gerasim.in/api/BusBooking/PostBusBooking",formValue).subscribe(
      (response)=>{
        console.log("Booking saved to backend:", response);
        this.vendorList.push({ ...formValue });
      }
     );
  }

  createForm() {
    this.vendorForm = this.fb.group({
      vendorId: [this.vendor.vendorId],
      vendorName: [
        this.vendor.vendorName,
        Validators.required
      ],
      contactNo: [
        this.vendor.contactNo,
        Validators.required
      ],
      emailId: [
        this.vendor.emailId,
        [Validators.required, Validators.email]
      ]
    });
  }

  saveVendor() {
    if (this.vendorForm.invalid) return;

    const formValue = this.vendorForm.value;

    if (this.isEdit) {
      // UPDATE
      const index = this.vendorList.findIndex(v => v.vendorId === formValue.vendorId);
      if (index !== -1) {
        this.vendorList[index] = { ...formValue };
      }
      this.isEdit = false;
    } else {
      // CREATE

       formValue.vendorId = this.vendorList.length + 1; // Auto ID
      this.vendorList.push({ ...formValue });

      // this.http.post("https://api.freeprojectapi.com/api/BusBooking/PostBusVendors",
      // formValue).subscribe((response)=>{
      //   console.log("Vendor saved to backend:", response);
      //   this.vendorList.push({ ...formValue });
      //   });

    }

    this.resetForm();
  }


  resetForm() {
    this.vendor = new CarModel();
    this.vendorForm.reset(this.vendor);
  }


  deleteVendor(id: number) {
    this.vendorList = this.vendorList.filter(v => v.vendorId !== id);

    // this.http.delete(`https://api.freeprojectapi.com/api/BusBooking/DeleteBusVendor?id=${id}`).subscribe
    //   ((response)=>{
    //     console.log("Vendor deleted from backend:", response);
    //   });

  }


  editVendor(vendor: CarModel) {
    this.isEdit = true;
    this.vendor = { ...vendor }; // clone object

    this.vendorForm.patchValue(this.vendor);
  }






}
