import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticlesService } from '../services/articles.service';
import { Article } from '../models/article.model';
import { ListErrorsComponent } from '../components/list-errors/list-errors.component';

/**
 * Editor Component - Angular 18 Migration
 * 
 * Original: src/js/editor/editor.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced $state with Router and ActivatedRoute
 * - Replaced promises with RxJS Observables
 * - Replaced ng-model with [(ngModel)]
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, ListErrorsComponent],
  templateUrl: './editor.component.html'
})
export class EditorComponent implements OnInit {
  article: Partial<Article> = {
    title: '',
    description: '',
    body: '',
    tagList: []
  };
  tagField = '';
  isSubmitting = false;
  errors: { [key: string]: string[] } | null = null;

  constructor(
    private articlesService: ArticlesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Get article from route resolver (if editing)
    this.route.data.subscribe((data) => {
      const article = data['article'] as Article | null;
      if (article) {
        this.article = {
          slug: article.slug,
          title: article.title,
          description: article.description,
          body: article.body,
          tagList: [...article.tagList]
        };
      }
    });
  }

  addTag() {
    if (this.tagField && !this.article.tagList?.includes(this.tagField)) {
      if (!this.article.tagList) {
        this.article.tagList = [];
      }
      this.article.tagList.push(this.tagField);
      this.tagField = '';
    }
  }

  removeTag(tagName: string) {
    if (this.article.tagList) {
      this.article.tagList = this.article.tagList.filter((tag) => tag !== tagName);
    }
  }

  submit() {
    this.isSubmitting = true;
    this.errors = null;

    this.articlesService.save(this.article).subscribe({
      next: (newArticle) => {
        this.router.navigate(['/article', newArticle.slug]);
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err.error?.errors) {
          this.errors = err.error.errors;
        } else {
          this.errors = { general: ['An error occurred'] };
        }
      }
    });
  }
}

