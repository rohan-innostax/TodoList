import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  MyEmployees = [
    {id:1, name:'John'},
    {id:2, name:'Doe'},
    {id:3, name:'Smith'},
    {id:4, name:'Brown'},
    {id:5, name:'Johnson'}
  ]

  constructor(private router: Router) { }
  EmpClick(employee: any) {
    this.router.navigate(['/employee', employee.id])
  }
}
