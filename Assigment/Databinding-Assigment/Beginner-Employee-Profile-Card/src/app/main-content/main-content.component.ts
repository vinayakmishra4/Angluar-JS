import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-main-content',
  templateUrl: './main-content.component.html',
  styleUrls: ['./main-content.component.css']
})
export class MainContentComponent implements OnInit
{
  // Employee personal details
  employeeName: string = '';
  employeeId: string = '';
  employeeEmail: string = '';

  // Employee designation and department
  employeeDesignation: string = '';
  employeeDepartment: string = '';

  // Employee profile picture
  employeeProfileImage: string = 'data:image/png;base64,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';

  // Employee salary
  employeeSalary: number = 20000;

  // Employee status
  isEmployeeActive: boolean = true;

  // Store the original employee ID
  private originalEmployeeId: string = '';

  // Salary configurations
  readonly minimumSalary: number = 0;
  readonly maximumSalary: number = 200000;
  readonly salaryStep: number = 5000;
  readonly initialSalary: number = 20000;


  // Executes when the component is initialized
  ngOnInit(): void
  {
    this.generateEmployeeId();

    // Save the original employee ID
    this.originalEmployeeId = this.employeeId;
  }


  // Generate employee ID
  generateEmployeeId(): void
  {
    // Get the current year
    const year = new Date().getFullYear();

    // Generate a random four-digit number
    const randomNumber = Math.floor(
      1000 + Math.random() * 9000
    );

    // Generate the employee ID
    this.employeeId = `EMP-${year}-${randomNumber}`;
  }


  // Increase employee salary
  increaseSalary(): void
  {
    this.employeeSalary = Math.min(
      this.employeeSalary + this.salaryStep,
      this.maximumSalary
    );
  }


  // Decrease employee salary
  decreaseSalary(): void
  {
    this.employeeSalary = Math.max(
      this.employeeSalary - this.salaryStep,
      this.minimumSalary
    );
  }


  // Toggle employee status
  toggleEmployeeStatus(): void
  {
    this.isEmployeeActive = !this.isEmployeeActive;
  }


  // Reset employee information
  resetEmployeeDetails(): void
  {
    this.employeeName = '';
    this.employeeEmail = '';
    this.employeeDesignation= '';
    this.employeeDepartment = '';
    this.employeeSalary = this.initialSalary;
    this.isEmployeeActive = true;
    this.employeeId = this.originalEmployeeId;
  }
}
