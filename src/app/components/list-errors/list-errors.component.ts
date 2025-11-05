import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * List Errors Component - Angular 18 Migration
 * 
 * Original: src/js/components/list-errors.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced ng-repeat with *ngFor
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-list-errors',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-errors.component.html'
})
export class ListErrorsComponent {
  @Input() errors: { [key: string]: string[] } | null = null;

  get errorEntries(): Array<{ field: string; errors: string[] }> {
    if (!this.errors) {
      return [];
    }
    return Object.entries(this.errors).map(([field, errors]) => ({
      field,
      errors
    }));
  }
}

