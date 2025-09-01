import { PowerPipe } from './pipe/power.pipe';
import { Component, Input } from '@angular/core';
import { User } from './model/user';
import { userdata } from './data/userdata';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [CommonModule,PowerPipe,FormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  user:User[];
   @Input() base:number=0;
   @Input() exponent:number=0;

  constructor(){
    this.user=userdata;
    console.log(JSON.stringify(this.user))

  }


}
