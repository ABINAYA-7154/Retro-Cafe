// File: C:\Users\pc\retro-cafe\src\app\approute.ts

import { Routes } from '@angular/router';
import { AboutComponent } from './about';
import { ContactUsComponent } from './contact-us';
import { RecipesComponent } from './recipes';

export const routes: Routes = [
  { path: 'recipes', component: RecipesComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact-us', component: ContactUsComponent }
];
