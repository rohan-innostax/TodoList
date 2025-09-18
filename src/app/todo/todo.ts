import { Component } from '@angular/core';
import { TodoServices, Task } from './todo-services';


@Component({
  selector: 'app-todo',
  standalone: false,
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class Todo {
  newTask: string = '';

  constructor(public todoService: TodoServices) {}


  addTask(): void {
    this.todoService.addTask(this.newTask);
    this.newTask = '';
  }

  get tasks(): Task[] {
    return this.todoService.getTasks();
  }

  get incompleteTasksCount(): number {
    return this.todoService.getIncompleteTaskCount();
  }

  saveTask(): void {
    this.todoService.saveTasks();
  }

  deleteTask(index: number) : void {
    this.todoService.deleteTask(index);
  }
}
