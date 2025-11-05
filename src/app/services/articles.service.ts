import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { Article, ArticlesResponse, ArticleResponse, ArticleQueryConfig } from '../models/article.model';

/**
 * Articles Service - Angular 18 Migration
 * 
 * Original: src/js/services/articles.service.js
 * 
 * Key Changes:
 * - Converted from ES6 class to @Injectable service
 * - Replaced $http with HttpClient
 * - Replaced $q promises with RxJS Observables
 * - Used HttpParams for query parameters
 * - Added proper TypeScript typing
 */
@Injectable({
  providedIn: 'root'
})
export class ArticlesService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Query articles with filters
   * @param config - Query configuration
   * @returns Observable<ArticlesResponse>
   */
  query(config: ArticleQueryConfig): Observable<ArticlesResponse> {
    let url = `${this.apiUrl}/articles`;
    
    // Add /feed if type is 'feed'
    if (config.type === 'feed') {
      url += '/feed';
    }

    // Build query parameters
    let params = new HttpParams();
    if (config.filters) {
      Object.keys(config.filters).forEach((key) => {
        const value = config.filters![key as keyof typeof config.filters];
        if (value !== undefined && value !== null) {
          params = params.set(key, value.toString());
        }
      });
    }

    return this.http.get<ArticlesResponse>(url, { params });
  }

  /**
   * Get a single article by slug
   * @param slug - Article slug
   * @returns Observable<Article>
   */
  get(slug: string): Observable<Article> {
    if (!slug || !slug.trim()) {
      throw new Error('Article slug is empty');
    }

    const url = `${this.apiUrl}/articles/${slug}`;
    return this.http.get<ArticleResponse>(url).pipe(
      map((res) => res.article)
    );
  }

  /**
   * Delete an article
   * @param slug - Article slug
   * @returns Observable<void>
   */
  destroy(slug: string): Observable<void> {
    const url = `${this.apiUrl}/articles/${slug}`;
    return this.http.delete<void>(url);
  }

  /**
   * Save (create or update) an article
   * @param article - Article data
   * @returns Observable<Article>
   */
  save(article: Partial<Article>): Observable<Article> {
    const slug = article.slug;
    let url: string;
    let method: 'POST' | 'PUT';

    if (slug) {
      // Update existing article
      url = `${this.apiUrl}/articles/${slug}`;
      method = 'PUT';
      // Remove slug from article data
      const { slug: _, ...articleData } = article;
      article = articleData;
    } else {
      // Create new article
      url = `${this.apiUrl}/articles`;
      method = 'POST';
    }

    return this.http.request<ArticleResponse>(method, url, {
      body: { article }
    }).pipe(
      map((res) => res.article)
    );
  }

  /**
   * Favorite an article
   * @param slug - Article slug
   * @returns Observable<ArticleResponse>
   */
  favorite(slug: string): Observable<ArticleResponse> {
    const url = `${this.apiUrl}/articles/${slug}/favorite`;
    return this.http.post<ArticleResponse>(url, {});
  }

  /**
   * Unfavorite an article
   * @param slug - Article slug
   * @returns Observable<ArticleResponse>
   */
  unfavorite(slug: string): Observable<ArticleResponse> {
    const url = `${this.apiUrl}/articles/${slug}/favorite`;
    return this.http.delete<ArticleResponse>(url);
  }
}

