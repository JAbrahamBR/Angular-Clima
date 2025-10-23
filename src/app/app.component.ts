// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Para usar *ngIf
import { WeatherService } from './services/weather.spec'; // Nuestro servicio

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], // <-- Lo necesitamos
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  weatherData: any; // Aquí guardaremos la respuesta de la API
  city = 'Esquipulas'; // Ciudad por defecto

  constructor(private weatherService: WeatherService) { }

  ngOnInit(): void {
    this.getWeather();
  }

  getWeather() {
    this.weatherService.getWeatherByCity(this.city)
      .subscribe({
        next: (data) => {
          this.weatherData = data;
          console.log(this.weatherData); // Para ver todos los datos en la consola
        },
        error: (err) => console.error('Error al obtener el clima:', err)
      });
  }
}