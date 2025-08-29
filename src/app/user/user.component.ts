import { Component } from '@angular/core';
import { User } from './model/user';
import { userdata } from './data/userdata';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [CommonModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  user:User[];

  constructor(){
    this.user=userdata;
    console.log(JSON.stringify(this.user))

  }


}
