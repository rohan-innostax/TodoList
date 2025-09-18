import { Component } from '@angular/core';
import { UserModel } from '../models/user-model';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-tdf',
  standalone: false,
  templateUrl: './tdf.html',
  styleUrl: './tdf.css'
})
export class Tdf {
  std = new UserModel();
  constructor() {
    this.std.country = "";
  }
save(formData:any){
  console.log(formData.value);
  formData.resetForm();
  // const std = new UserModel(formData.name, formData.email, formData.age);
}

}
