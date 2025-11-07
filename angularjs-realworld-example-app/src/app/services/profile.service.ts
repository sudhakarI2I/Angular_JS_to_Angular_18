import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { Profile, ProfileResponse } from '../models/profile.model';

/**
 * Profile Service - Angular 18 Migration
 * 
 * Original: src/js/services/profile.service.js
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
export class ProfileService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Get user profile by username
   * @param username - Username
   * @returns Observable<Profile>
   */
  get(username: string): Observable<Profile> {
    const url = `${this.apiUrl}/profiles/${username}`;
    return this.http.get<ProfileResponse>(url).pipe(
      map((res) => res.profile)
    );
  }

  /**
   * Follow a user
   * @param username - Username to follow
   * @returns Observable<ProfileResponse>
   */
  follow(username: string): Observable<ProfileResponse> {
    const url = `${this.apiUrl}/profiles/${username}/follow`;
    return this.http.post<ProfileResponse>(url, {});
  }

  /**
   * Unfollow a user
   * @param username - Username to unfollow
   * @returns Observable<ProfileResponse>
   */
  unfollow(username: string): Observable<ProfileResponse> {
    const url = `${this.apiUrl}/profiles/${username}/follow`;
    return this.http.delete<ProfileResponse>(url);
  }
}

