// File: C:\Users\pc\retro-cafe\src\main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/approute';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
});
