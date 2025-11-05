import { Component, Input, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { ArticlesService } from '../../services/articles.service';
import { Article, ArticleQueryConfig } from '../../models/article.model';
import { ArticlePreviewComponent } from '../article-preview/article-preview.component';
import { ListPaginationComponent } from '../list-pagination/list-pagination.component';

/**
 * Article List Component - Angular 18 Migration
 * 
 * Original: src/js/components/article-helpers/article-list.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced $scope.$on with @Input and @Output
 * - Replaced $broadcast/$emit with EventEmitters
 * - Replaced promises with RxJS Observables
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [CommonModule, ArticlePreviewComponent, ListPaginationComponent],
  templateUrl: './article-list.component.html'
})
export class ArticleListComponent implements OnInit, OnDestroy {
  @Input() limit: number = 10;
  @Input() listConfig: ArticleQueryConfig = {};
  @Output() listConfigChange = new EventEmitter<ArticleQueryConfig>();
  
  list: Article[] = [];
  loading = false;
  totalPages: number = 0;
  currentPage: number = 1;
  
  private destroy$ = new Subject<void>();

  constructor(private articlesService: ArticlesService) {}

  ngOnInit() {
    this.setListTo(this.listConfig);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  setListTo(newList: ArticleQueryConfig) {
    this.list = [];
    this.listConfig = newList;
    this.listConfigChange.emit(this.listConfig);
    this.runQuery();
  }

  setPageTo(pageNumber: number) {
    this.currentPage = pageNumber;
    this.listConfig = { ...this.listConfig, currentPage: pageNumber };
    this.listConfigChange.emit(this.listConfig);
    this.runQuery();
  }

  runQuery() {
    this.loading = true;
    this.listConfig = this.listConfig || {};

    const queryConfig: ArticleQueryConfig = {
      type: this.listConfig.type || undefined,
      filters: {
        ...this.listConfig.filters,
        limit: this.limit
      }
    };

    // Set current page
    if (!this.listConfig.currentPage) {
      this.listConfig.currentPage = 1;
    }
    this.currentPage = this.listConfig.currentPage;

    // Add offset filter
    queryConfig.filters!.offset = (this.limit * (this.currentPage - 1));

    this.articlesService.query(queryConfig).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (res) => {
        this.loading = false;
        this.list = res.articles;
        this.totalPages = Math.ceil(res.articlesCount / this.limit);
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

