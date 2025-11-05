import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * List Pagination Component - Angular 18 Migration
 * 
 * Original: src/js/components/article-helpers/list-pagination.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced $scope.$emit with @Output EventEmitter
 * - Replaced ng-repeat with *ngFor
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-list-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-pagination.component.html'
})
export class ListPaginationComponent {
  @Input() totalPages: number = 0;
  @Input() currentPage: number = 1;
  @Output() pageChange = new EventEmitter<number>();

  pageRange(total: number): number[] {
    const pages: number[] = [];
    for (let i = 0; i < total; i++) {
      pages.push(i + 1);
    }
    return pages;
  }

  changePage(pageNumber: number) {
    this.pageChange.emit(pageNumber);
  }
}

