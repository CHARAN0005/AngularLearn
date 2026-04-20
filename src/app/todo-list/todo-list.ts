import { Component, inject, OnInit, signal } from '@angular/core';
import { catchError } from 'rxjs';
import { TodoService } from '../services/todo';
import { Todo } from '../model/Todo';
import { TodoServices } from '../services/todo-list';
import { HighlightDirective } from '../directives/highlight';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterPipesPipe } from '../pipes/filter-pipes-pipe';


@Component({
  selector: 'app-todo-list',
  imports: [HighlightDirective,UpperCasePipe,FormsModule,FilterPipesPipe],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList implements OnInit {

  todoService = inject(TodoServices);
  todoItem=signal<Array<Todo>>([]);


  searchTerm=signal('');


  ngOnInit(): void {
     this.todoService.getApi().pipe(
      catchError((err)=>{
        console.log(err);
        throw err;
      })
     ).subscribe((data)=>
    {
      this.todoItem.set(data)
    })
  }  
updateTodo(todoThing:Todo)
  {
    this.todoItem.update(
      (todos)=>{
        return todos.map(todo=>{ if(todo.userId===todoThing.userId)
          {
            return{ ...todo,completed:!todo.completed,
            }
          } return todo})
      }
    )
  }
}
