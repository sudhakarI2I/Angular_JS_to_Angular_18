import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ArticlesService } from '../../services/articles.service';
import { UserService } from '../../services/user.service';
import { Article } from '../../models/article.model';

/**
 * Favorite Button Component - Angular 18 Migration
 * 
 * Original: src/js/components/buttons/favorite-btn.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced transclude with ng-content
 * - Replaced promises with RxJS Observables
 * - Replaced $state with Router
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-favorite-btn',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorite-btn.component.html'
})
export class FavoriteBtnComponent {
  @Input() article!: Article;
  isSubmitting = false;

  constructor(
    private articlesService: ArticlesService,
    private userService: UserService,
    private router: Router
  ) {}

  submit() {
    this.isSubmitting = true;

    if (!this.userService.current) {
      this.router.navigate(['/register']);
      return;
    }

    if (this.article.favorited) {
      this.articlesService.unfavorite(this.article.slug).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.article.favorited = false;
          this.article.favoritesCount--;
        },
        error: () => {
          this.isSubmitting = false;
        }
      });
    } else {
      this.articlesService.favorite(this.article.slug).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.article.favorited = true;
          this.article.favoritesCount++;
        },
        error: () => {
          this.isSubmitting = false;
        }
      });
    }
  }
}

