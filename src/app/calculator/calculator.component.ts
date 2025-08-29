import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calculator } from './model/calculator';

@Component({
  selector: 'app-calculator',
  imports: [CommonModule,FormsModule],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})
export class CalculatorComponent {
 @Input() calc:Calculator;
 status:boolean=false;

  constructor(){
    this.calc=new Calculator();
  }

  addition(){
    this.calc.n3=this.calc.n1+this.calc.n2
     this.status=true;
  }
  subtraction(){
    this.status=true;
    this.calc.n3=this.calc.n1-this.calc.n2
  }
  multiplication(){
    this.status=true;
    this.calc.n3=this.calc.n1*this.calc.n2
  }

  division(){
    this.status=true;
    this.calc.n3=this.calc.n1/this.calc.n2
  }


}
