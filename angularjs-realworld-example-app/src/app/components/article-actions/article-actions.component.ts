import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ArticlesService } from '../../services/articles.service';
import { UserService } from '../../services/user.service';
import { Article } from '../../models/article.model';
import { ArticleMetaComponent } from '../article-meta/article-meta.component';
import { FavoriteBtnComponent } from '../favorite-btn/favorite-btn.component';
import { FollowBtnComponent } from '../follow-btn/follow-btn.component';

/**
 * Article Actions Component - Angular 18 Migration
 * 
 * Original: src/js/article/article-actions.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced promises with RxJS Observables
 * - Replaced $state with Router
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-article-actions',
  standalone: true,
  imports: [CommonModule, RouterModule, ArticleMetaComponent, FavoriteBtnComponent, FollowBtnComponent],
  templateUrl: './article-actions.component.html'
})
export class ArticleActionsComponent {
  @Input() article!: Article;
  isDeleting = false;

  constructor(
    private articlesService: ArticlesService,
    private userService: UserService,
    private router: Router
  ) {}

  get canModify(): boolean {
    const currentUser = this.userService.current;
    return currentUser ? currentUser.username === this.article.author.username : false;
  }

  deleteArticle() {
    this.isDeleting = true;
    this.articlesService.destroy(this.article.slug).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: () => {
        this.router.navigate(['/']);
      }
    });
  }
}

