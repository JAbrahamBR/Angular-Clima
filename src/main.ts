// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http'; // <-- ¡IMPORTANTE!
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient() // <-- ESTA ES LA FORMA MODERNA
  ]
}).catch(err => console.error(err));