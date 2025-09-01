import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BookService } from './service/book.service';
import { Book } from './model/book';

@Component({
  selector: 'app-book',
  imports: [CommonModule],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent {
   b2:Book[];
 constructor(private service:BookService){
    this.b2=service.getAllBook();
 }
}
