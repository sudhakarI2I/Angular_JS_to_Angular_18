import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CommentsService } from '../services/comments.service';
import { UserService } from '../services/user.service';
import { Article } from '../models/article.model';
import { Comment } from '../models/comment.model';
import { ArticleActionsComponent } from '../components/article-actions/article-actions.component';
import { CommentComponent } from '../components/comment/comment.component';
import { ListErrorsComponent } from '../components/list-errors/list-errors.component';
import { ShowAuthedDirective } from '../directives/show-authed.directive';
import { marked } from 'marked';
import { User } from '../models/user.model';

/**
 * Article Component - Angular 18 Migration
 * 
 * Original: src/js/article/article.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced $sce.trustAsHtml with DomSanitizer
 * - Replaced promises with RxJS Observables
 * - Used marked library for markdown rendering
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-article',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ArticleActionsComponent,
    CommentComponent,
    ListErrorsComponent,
    ShowAuthedDirective
  ],
  templateUrl: './article.component.html'
})
export class ArticleComponent implements OnInit {
  article!: Article;
  comments: Comment[] = [];
  currentUser!: User | null;
  articleBody: SafeHtml = '';
  
  commentForm = {
    isSubmitting: false,
    body: '',
    errors: {} as { [key: string]: string[] }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private commentsService: CommentsService,
    private userService: UserService,
    private sanitizer: DomSanitizer
  ) {
    this.currentUser = this.userService.current;
  }

  ngOnInit() {
    // Get article from route resolver
    this.route.data.subscribe((data) => {
      const article = data['article'] as Article;
      if (article) {
        this.article = article;
        // Render markdown to HTML
        this.articleBody = this.sanitizer.bypassSecurityTrustHtml(
          marked.parse(article.body, { breaks: true })
        );
        // Load comments
        this.loadComments();
      }
    });

    this.resetCommentForm();
  }

  loadComments() {
    this.commentsService.getAll(this.article.slug).subscribe({
      next: (comments) => {
        this.comments = comments;
      }
    });
  }

  resetCommentForm() {
    this.commentForm = {
      isSubmitting: false,
      body: '',
      errors: {}
    };
  }

  addComment() {
    this.commentForm.isSubmitting = true;
    this.commentForm.errors = {};

    this.commentsService.add(this.article.slug, this.commentForm.body).subscribe({
      next: (comment) => {
        this.comments.unshift(comment);
        this.resetCommentForm();
      },
      error: (err) => {
        this.commentForm.isSubmitting = false;
        if (err.error?.errors) {
          this.commentForm.errors = err.error.errors;
        }
      }
    });
  }

  deleteComment(commentId: number) {
    this.commentsService.destroy(commentId, this.article.slug).subscribe({
      next: () => {
        // Find and remove the comment by ID
        const index = this.comments.findIndex(c => c.id === commentId);
        if (index !== -1) {
          this.comments.splice(index, 1);
        }
      }
    });
  }
}

