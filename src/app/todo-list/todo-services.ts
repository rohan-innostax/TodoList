import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Task {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoListServices {

  constructor(private client:HttpClient) {}
tasks: Task[] = [];

private url = "https://jsonplaceholder.typicode.com/todos"


  loadTasks(): void {

    const data = localStorage.getItem('tasks');
    if (data) {
      this.tasks = JSON.parse(data);
    }
  }

  fetchTask(): Observable<Task[]> {
    return this.client.get<Task[]>(this.url);
  }

  getTask(): Task [] {
    return this.tasks;
  }

   saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
  



}
