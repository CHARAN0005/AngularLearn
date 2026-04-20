import { Component, inject, OnInit, signal } from '@angular/core';
import { TodoService } from '../services/todo';
import { todo } from '../model/todo.item';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {

  todoService = inject(TodoService);
  todoItem=signal<Array<todo>>([]);

  ngOnInit(): void {
      console.log(this.todoService.todoItems[0]);
      this.todoItem.set(this.todoService.todoItems);
  }

}
