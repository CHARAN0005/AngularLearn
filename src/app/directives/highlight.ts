import {Directive, ElementRef,HostListener,Input,effect, inject, input, output, signal} from '@angular/core';
import { Todo } from '../model/Todo';

@Directive({
  selector: '[appHighlight]',
   standalone: true
  
})
export class HighlightDirective {
  isCompleted=input(false);
  el=inject(ElementRef);
  todo=input.required<Todo>();
  todoToggled=output<Todo>();
  styleEffect=effect(()=>{
  if(this.isCompleted())
  {
    this.el.nativeElement.style.textDecoration='line-through';
    this.el.nativeElement.style.backgroundColor='green';
  }
  else{
    
    this.el.nativeElement.style.textDecoration='none';
    this.el.nativeElement.style.backgroundColor='';
  }
 
  
 
  })
  @HostListener('click')
  onClick() {
    this.todoToggled.emit(this.todo());
  }
  

  

}