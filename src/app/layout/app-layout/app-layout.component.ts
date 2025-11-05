import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

/**
 * App Layout Component - Angular 18 Migration
 * 
 * Original: src/js/layout/app-view.html
 * 
 * Key Changes:
 * - Converted template to Angular component
 * - Replaced ui-view with router-outlet
 * - Used standalone component architecture
 */
@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <router-outlet></router-outlet>
    <app-footer></app-footer>
  `
})
export class AppLayoutComponent {}

