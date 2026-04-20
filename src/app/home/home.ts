import { Component,  signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { RouterLink } from '@angular/router';
// import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  Homemessage=signal('Hello Charan 123');
  keyevent(event:KeyboardEvent)
  {
    console.log(`user pressed ${event.key}`)
  }
}
