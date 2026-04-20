import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../model/Todo';

@Pipe({
  name: 'filterPipes',
})
export class FilterPipesPipe implements PipeTransform {
  transform(todo:Todo[], searchTerm: string): Todo[]{
    if(!searchTerm){
    return todo;
    }
    const text=searchTerm.toLowerCase();

    return todo.filter((todos)=> {return todos.title.toLowerCase().includes(text)})
    



  }
}
