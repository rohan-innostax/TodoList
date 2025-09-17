import { Component } from '@angular/core';
import { TodoListServices, Task } from './todo-services';

@Component({
  selector: 'app-todo-list',
  standalone: false,
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoList {
  tasks: Task[] = [];
  constructor(public todoListService: TodoListServices) {}

  ngOnInit(): void {
    this.todoListService.loadTasks();
    this.tasks = this.todoListService.getTask();
  }

   fetchTasks(): void {
    this.todoListService.fetchTask().subscribe((response: Task[])=> {
      this.tasks = response;                    
      this.todoListService.tasks = response;     
      this.todoListService.saveTasks();      
    });
   }

   get allTasks(): Task[] {
       return this.todoListService.getTask();
     }

     saveTask(): void {
    this.todoListService.saveTasks();
  }
}
