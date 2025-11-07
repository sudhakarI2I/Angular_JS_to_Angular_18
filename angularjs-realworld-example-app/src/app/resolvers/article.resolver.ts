import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ArticlesService } from '../services/articles.service';
import { Article } from '../models/article.model';

/**
 * Article Resolver - Angular 18 Migration
 * 
 * Replaces UI-Router resolve blocks
 * Pre-loads article data before route activation
 */
export const articleResolver: ResolveFn<Article | null> = (route, state) => {
  const articlesService = inject(ArticlesService);
  const router = inject(Router);
  const slug = route.paramMap.get('slug');

  if (!slug) {
    router.navigate(['/']);
    return of(null);
  }

  return articlesService.get(slug).pipe(
    catchError(() => {
      router.navigate(['/']);
      return of(null);
    })
  );
};

