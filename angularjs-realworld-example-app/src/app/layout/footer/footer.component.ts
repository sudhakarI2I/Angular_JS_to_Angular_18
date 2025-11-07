import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../../environments/environment';

/**
 * Footer Component - Angular 18 Migration
 * 
 * Original: src/js/layout/footer.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced ui-sref with routerLink
 * - Replaced ng-bind with interpolation
 * - Replaced date filter with Date object and formatting
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  appName = environment.appName;
  currentYear = new Date().getFullYear();
}

