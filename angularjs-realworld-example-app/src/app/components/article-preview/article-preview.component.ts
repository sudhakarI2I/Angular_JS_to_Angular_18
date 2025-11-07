import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Article } from '../../models/article.model';
import { ArticleMetaComponent } from '../article-meta/article-meta.component';
import { FavoriteBtnComponent } from '../favorite-btn/favorite-btn.component';

/**
 * Article Preview Component - Angular 18 Migration
 * 
 * Original: src/js/components/article-helpers/article-preview.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced ui-sref with routerLink
 * - Replaced ng-bind with interpolation
 * - Replaced ng-repeat with *ngFor
 */
@Component({
  selector: 'app-article-preview',
  standalone: true,
  imports: [CommonModule, RouterModule, ArticleMetaComponent, FavoriteBtnComponent],
  templateUrl: './article-preview.component.html'
})
export class ArticlePreviewComponent {
  @Input() article!: Article;
}

