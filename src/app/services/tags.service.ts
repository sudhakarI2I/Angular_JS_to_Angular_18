import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../environments/environment';

/**
 * Tags Service - Angular 18 Migration
 * 
 * Original: src/js/services/tags.service.js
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
export class TagsService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Get all available tags
   * @returns Observable<string[]>
   */
  getAll(): Observable<string[]> {
    const url = `${this.apiUrl}/tags`;
    return this.http.get<{ tags: string[] }>(url).pipe(
      map((res) => res.tags)
    );
  }
}

