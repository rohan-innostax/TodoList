import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-details',
  standalone: false,
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css'
})
export class EmployeeDetails {
  public EmpId:any;
  constructor(private route: ActivatedRoute){}

  ngOnInit(): void {
    let id = this.route.snapshot.paramMap.get('id')
    this.EmpId = id;
  }
}
