import { Component, OnInit } from '@angular/core';

export interface Tasks {
  id: number;
  name: string;
  status: boolean;
}
@Component({
  selector: 'app-todo',
  standalone: false,
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {
  tasks: Tasks[];
  isUpdate: boolean = false;
  selectedId!: number;
  ngOnInit() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }
  }

  constructor() {
    // Default Tasks Data
    this.tasks = [
      { id: 1, name: 'Go to gym', status: false },
      { id: 2, name: 'Go shopping', status: true },
      { id: 3, name: 'Buy a milk', status: true },
    ];
  }

  // Methods

  // Delete Task Using Id
  onDelete(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
  openUpdate(id: number) {
    this.selectedId = id;
    this.isUpdate = !this.isUpdate;
  }

  // Save All Tasks
  onSaveData() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
