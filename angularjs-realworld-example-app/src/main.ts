import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

/**
 * Bootstrap Application - Angular 18
 * 
 * Replaces AngularJS bootstrap in app.js
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

