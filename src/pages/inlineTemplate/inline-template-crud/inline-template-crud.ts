import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inline-template-crud',
  imports: [FormsModule, CommonModule],
  templateUrl: './inline-template-crud.html',
  styleUrl: './inline-template-crud.css',
})
export class InlineTemplateCRUD implements OnInit {

  postList: any[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.getAllPosts();
  }

  getAllPosts() {
    this.http.get("https://jsonplaceholder.typicode.com/posts").subscribe(
      (res: any) => {
        console.log("Data fetched successfully");
        this.postList = res;
      }
    );
  }

  addNew() {
    this.removeEditable();
    //creating an empty object and adding to the top of the list
    const newObj = {
      "userId": "",
      "id": 0,     //id is the primary key
      "title": "",
      "body": "",
      "isEditable": true
    };
    this.postList.unshift(newObj);
  }

  saveItem(item: any) {
    if (item.userId == "" || item.title == "" || item.body == "") {
      alert("Please fill all the fields");
      return;
    } else {
      console.log("Saved data: ", item);
      //save data to postList
      item.isEditable = false;
      this.postList.push(item);

    }

  }

  updateItem(item: any) {
    if (item.userId == "" || item.title == "" || item.body == "") {
      alert("Please fill all the fields");
      return;
    } else {
      console.log("Updated data: ", item);
      //update data to postList
      item.isEditable = false;
      if (item.id == 0) {
        //remove the old item with id 0
        this.postList = this.postList.filter(i => i.id !== 0);
        //add the updated item
        this.postList.push(item);
      }
    }
  }

  cancelItem(item: any) {
    //used to remove the newly added row if canceled
    if (item.id == 0) {
      this.postList.splice(0, 1);
    }

    item.isEditable = false;
  }

  onEdit(record: any) {
    //only current record is editable
    this.removeEditable();
    //make the row editable and show save and cancel buttons
    record.isEditable = true;
  }

  deleteItem(record: any) {
    this.postList = this.postList.filter(item => item.id !== record.id);
  }

  removeEditable() {
    //enable only 1 row to be editable
    this.postList.forEach((element, index) => {
      element.isEditable = false;
    });
  }

}
