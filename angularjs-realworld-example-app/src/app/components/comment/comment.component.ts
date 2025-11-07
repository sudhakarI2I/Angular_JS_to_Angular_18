import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { Comment } from '../../models/comment.model';

/**
 * Comment Component - Angular 18 Migration
 * 
 * Original: src/js/article/comment.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced callback binding with @Output EventEmitter
 * - Replaced ui-sref with routerLink
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-comment',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './comment.component.html'
})
export class CommentComponent {
  @Input() data!: Comment;
  @Output() delete = new EventEmitter<number>();

  constructor(private userService: UserService) {}

  get canModify(): boolean {
    const currentUser = this.userService.current;
    return currentUser ? currentUser.username === this.data.author.username : false;
  }

  deleteComment() {
    this.delete.emit(this.data.id);
  }
}

