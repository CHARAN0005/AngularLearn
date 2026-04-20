import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-counter',
  imports: [FormsModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter=signal(0);
  incre()
  {
    this.counter.update((val)=> { return val+1})
  }

  decre()
  {
this.counter.update((val)=> { return val-1})
  }
   
  reset()
  {
this.counter.set(0);
  }


}
