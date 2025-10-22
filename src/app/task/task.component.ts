import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Módulo para *ngFor
import { FormsModule } from '@angular/forms';    // Módulo para [(ngModel)]

@Component({
  selector: 'app-task',
  standalone: true, // Le decimos que este componente es independiente
  imports: [CommonModule, FormsModule], // Le damos las herramientas que necesita
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {
  tasks = [
    { title: 'Eliminar el archivo app.module.ts', completed: true },
    { title: 'Corregir los componentes', completed: false },
    { title: 'Verificar que todo funcione', completed: false }
  ];
  newTaskTitle = '';

  addTask() {
    if (this.newTaskTitle.trim()) {
      this.tasks.push({ title: this.newTaskTitle, completed: false });
      this.newTaskTitle = '';
    }
  }

  deleteTask(taskToDelete: any) {
    this.tasks = this.tasks.filter(task => task !== taskToDelete);
  }

  toggleTask(taskToToggle: any) {
    taskToToggle.completed = !taskToToggle.completed;
  }
}