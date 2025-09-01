import { Injectable } from '@angular/core';
import { Book } from '../model/book';
import { bookdata } from '../data/bookdata';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  b1:Book[];
  constructor() {
    this.b1=bookdata;
   }

  getAllBook(){
    return this.b1;
  }
}
