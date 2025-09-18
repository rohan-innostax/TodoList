import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { User } from './user/user';
import { Interpolation } from './interpolation/interpolation';
import { Todo } from './todo/todo';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { TodoList } from './todo-list/todo-list';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeDetails } from './employee-details/employee-details';
import { Tdf } from './tdf/tdf';

@NgModule({
  declarations: [
    App,
    User,
    Interpolation,
    Todo,
    TodoList,
    EmployeeList,
    EmployeeDetails,
    Tdf
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi()),
  ],
  bootstrap: [App]
})
export class AppModule { }
