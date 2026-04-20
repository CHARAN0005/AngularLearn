import { Injectable } from '@angular/core';
import { todo } from '../model/todo.item';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todoItems:Array<todo>=[
    {
id:1,
name:"Car",
available:true

    },
    {
id:2,
name:"bike",
available:false

    }
  ]
}
