import { Injectable } from '@angular/core';

export interface Task {
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoServices {
  private tasks: Task[] = [];

  constructor() {
    this.loadTasks();
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    this.tasks.push({ title: trimmed, completed: false });
    this.saveTasks();
  }

   saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  deleteTask(index: number): void {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  getIncompleteTaskCount(): number {
    return this.tasks.filter(t => !t.completed).length;
  }

  private loadTasks(): void {
    const data = localStorage.getItem('tasks');
    if (data) {
      this.tasks = JSON.parse(data);
    }
  }
}
