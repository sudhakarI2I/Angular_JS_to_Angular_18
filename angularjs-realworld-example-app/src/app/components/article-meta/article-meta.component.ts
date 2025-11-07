import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Article } from '../../models/article.model';

/**
 * Article Meta Component - Angular 18 Migration
 * 
 * Original: src/js/components/article-helpers/article-meta.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced transclude with ng-content
 * - Replaced ui-sref with routerLink
 * - Replaced ng-bind with interpolation
 * - Used date pipe for date formatting
 */
@Component({
  selector: 'app-article-meta',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './article-meta.component.html'
})
export class ArticleMetaComponent {
  @Input() article!: Article;
}

