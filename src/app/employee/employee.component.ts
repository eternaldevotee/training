import { CommonModule } from '@angular/common';
import { Employee } from './model/employee';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  imports: [CommonModule,FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent {
   emp:Employee;
   emp1:Employee[];
   width:number=200;
   height:number=180;
   imgsrc1:string="empimage.jpg"

   constructor(){
    this.emp=new Employee();
     this.emp1=[
         {"id":90001,"name":"kamal kumar","salary":67000},
         {"id":90002,"name":"sunil kumar","salary":90000},
         {"id":90003,"name":"pawan kumar","salary":45000},
         {"id":90004,"name":"ramesh kumar","salary":34000},
         {"id":90005,"name":"suresh kumar","salary":95000},
         {"id":90006,"name":"vimal kumar","salary":23000},
         {"id":90007,"name":"arun kumar","salary":71000},
         {"id":90008,"name":"rahul kumar","salary":69000},
     ] 
  }

  empinfo(){
    alert("employee id"+this.emp.id+"\nemployee name "+this.emp.name+"\nemployee salary "+this.emp.salary)
  }
  emp1info(){
    alert(JSON.stringify(this.emp1))
  }
}
``