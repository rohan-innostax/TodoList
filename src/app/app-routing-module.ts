import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TodoList } from './todo-list/todo-list';
import { Todo } from './todo/todo';

const routes: Routes = [
  {path:'todoList', component: TodoList},
  {path:'addTodo', component: Todo},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
