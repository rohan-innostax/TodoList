import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TodoList } from './todo-list/todo-list';
import { Todo } from './todo/todo';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeDetails } from './employee-details/employee-details';
import { Tdf } from './tdf/tdf';

const routes: Routes = [
  {path:'todoList', component: TodoList},
  {path:'addTodo', component: Todo},
  {path:'employee', component:EmployeeList},
  {path:'employee/:id', component:EmployeeDetails},
  {path:'tdf', component:Tdf}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
