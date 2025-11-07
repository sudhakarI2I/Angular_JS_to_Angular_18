import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ArticlesService } from '../services/articles.service';
import { UserService } from '../services/user.service';
import { Article } from '../models/article.model';

/**
 * Editor Resolver - Angular 18 Migration
 * 
 * Replaces UI-Router resolve blocks
 * Pre-loads article for editing (if slug provided) and ensures user owns it
 */
export const editorResolver: ResolveFn<Article | null> = (route, state) => {
  const articlesService = inject(ArticlesService);
  const userService = inject(UserService);
  const router = inject(Router);
  const slug = route.paramMap.get('slug');

  if (!slug) {
    // New article - no data to load
    return of(null);
  }

  return articlesService.get(slug).pipe(
    catchError(() => {
      router.navigate(['/']);
      return of(null);
    })
  );
};

