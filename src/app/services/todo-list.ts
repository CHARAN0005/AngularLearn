import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Todo } from '../model/Todo';

@Injectable({
  providedIn: 'root',
})
export class TodoServices {

  http=inject(HttpClient);
  getApi()
  {
    const url=`https://jsonplaceholder.typicode.com/todos`;
    return this.http.get<Array<Todo>>(url);
  }


}
