import { Component, inject, OnInit } from '@angular/core';
import { EmployeeIdService } from '../services/employee-id.service';

@Component({
  selector: 'app-main-content',
  templateUrl: './main-content.component.html',
  styleUrls: ['./main-content.component.css']
})
export class MainContentComponent implements OnInit
{

  // service for the employee id
  private idService = inject(EmployeeIdService);

  // Employee deatils
  name:string=' ';
  employeeId: string = ' ';
  EmailAddress:string=' ';

  // Employee Desgination
  designation:string=' ';
  designations: string[] =
  [
    'Software Developer',
    'Project Manager',
    'Business Analyst',
    'UI/UX Designer',
    'Quality Assurance Engineer',
    'Human Resources Manager',
    'Marketing Specialist',
    'Sales Executive',
    'Data Analyst',
    'Customer Support Representative'
  ];

  // Employee Departments
  department: string = '';
  departments: string[] =
  [
    'Engineering',
    'Human Resources',
    'Finance',
    'Marketing',
    'Sales',
    'Information Technology',
    'Operations',
    'Customer Support',
    'Research and Development',
    'Legal'
  ];

  //Employee salary
  esalary:number=20000;

  //Employee status
  Employeestatus:boolean=true;

  //genreate the employe id
  ngOnInit(): void
  {
    this.regenerateId();
  }

  regenerateId(): void {
    this.employeeId = this.idService.generateId('EMP');
  }

  // Function for increaing the salaruy
  salaryincres()
  {
    this.esalary=this.esalary + 5000;
  }

  // function for decrasing the salary
  salarydecres()
  {
    this.esalary=this.esalary - 5000;
  }
  
  // Toggle the employee between active and inactive.
  toggleStatus(): void {
    this.Employeestatus = !this.Employeestatus;
  }

  //reset the data using this function
  onreset(): void
  {
    this.name = '';
    this.EmailAddress = '';
    this.designation = '';
    this.department = '';
    this.esalary = 20000;
    this.Employeestatus = true;
    this.employeeId='';
  }

}
