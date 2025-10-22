import { Component } from '@angular/core';
import { TaskComponent } from './task/task.component'; // Importamos el componente de tareas

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskComponent], // Le decimos que vamos a usar el componente de tareas
  template: `
    <app-task></app-task>
  `
})
export class AppComponent {}