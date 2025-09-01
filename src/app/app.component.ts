import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeComponent } from './employee/employee.component';
import { CalculatorComponent } from './calculator/calculator.component';
import { UserComponent } from "./user/user.component";
import { BookComponent } from "./book/book.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmployeeComponent, CalculatorComponent, UserComponent, BookComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'App1';
   name:string;
   constructor(){
    this.name="amit kumar"
   }

}
