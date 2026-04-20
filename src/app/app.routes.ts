import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        pathMatch:'full',
        loadComponent:()=>{
            return import('./home/home').then( m=>m.Home);
        }
    },
    {
        path:'todo-list',
        loadComponent : ()=>{
            return import('./todo-list/todo-list').then(m=>m.TodoList);
        },

    },
       {
        path:'counter',
        loadComponent : ()=>{
            return import('./components/counter/counter').then(m=>m.Counter);
        },

    }
    
];
