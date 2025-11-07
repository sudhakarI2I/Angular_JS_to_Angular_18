import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { Comment, CommentResponse, CommentsResponse } from '../models/comment.model';

/**
 * Comments Service - Angular 18 Migration
 * 
 * Original: src/js/services/comments.service.js
 * 
 * Key Changes:
 * - Converted from ES6 class to @Injectable service
 * - Replaced $http with HttpClient
 * - Replaced promises with RxJS Observables
 * - Added proper TypeScript typing
 */
@Injectable({
  providedIn: 'root'
})
export class CommentsService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Add a comment to an article
   * @param slug - Article slug
   * @param payload - Comment body text
   * @returns Observable<Comment>
   */
  add(slug: string, payload: string): Observable<Comment> {
    const url = `${this.apiUrl}/articles/${slug}/comments`;
    return this.http.post<CommentResponse>(url, {
      comment: { body: payload }
    }).pipe(
      map((res) => res.comment)
    );
  }

  /**
   * Get all comments for an article
   * @param slug - Article slug
   * @returns Observable<Comment[]>
   */
  getAll(slug: string): Observable<Comment[]> {
    const url = `${this.apiUrl}/articles/${slug}/comments`;
    return this.http.get<CommentsResponse>(url).pipe(
      map((res) => res.comments)
    );
  }

  /**
   * Delete a comment
   * @param commentId - Comment ID
   * @param articleSlug - Article slug
   * @returns Observable<void>
   */
  destroy(commentId: number, articleSlug: string): Observable<void> {
    const url = `${this.apiUrl}/articles/${articleSlug}/comments/${commentId}`;
    return this.http.delete<void>(url);
  }
}

