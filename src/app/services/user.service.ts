import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { JwtService } from './jwt.service';
import { User, UserResponse, UserCredentials } from '../models/user.model';

/**
 * User Service - Angular 18 Migration
 * 
 * Original: src/js/services/user.service.js
 * 
 * Key Changes:
 * - Converted from ES6 class to @Injectable service
 * - Replaced $http with HttpClient
 * - Replaced $q promises with RxJS Observables
 * - Replaced $state with Angular Router
 * - Added proper TypeScript typing
 * - Used RxJS operators for better error handling
 */
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = environment.apiUrl;
  public current: User | null = null;

  constructor(
    private http: HttpClient,
    private jwtService: JwtService,
    private router: Router
  ) {}

  /**
   * Attempt authentication (login or register)
   * @param type - 'login' or 'register'
   * @param credentials - User credentials
   * @returns Observable<UserResponse>
   */
  attemptAuth(type: 'login' | 'register', credentials: UserCredentials): Observable<UserResponse> {
    const route = type === 'login' ? '/login' : '';
    const url = `${this.apiUrl}/users${route}`;

    return this.http.post<UserResponse>(url, { user: credentials }).pipe(
      tap((res) => {
        // Save token and set current user
        this.jwtService.save(res.user.token);
        this.current = res.user;
      })
    );
  }

  /**
   * Update current user
   * @param fields - User fields to update
   * @returns Observable<User>
   */
  update(fields: Partial<User>): Observable<User> {
    const url = `${this.apiUrl}/user`;

    return this.http.put<UserResponse>(url, { user: fields }).pipe(
      map((res) => {
        this.current = res.user;
        return res.user;
      })
    );
  }

  /**
   * Logout current user
   */
  logout(): void {
    this.current = null;
    this.jwtService.destroy();
    // Reload current route - Angular Router equivalent
    this.router.navigateByUrl(this.router.url, { skipLocationChange: true }).then(() => {
      window.location.reload();
    });
  }

  /**
   * Verify authentication status
   * Checks if JWT token exists and validates it with the server
   * @returns Observable<boolean>
   */
  verifyAuth(): Observable<boolean> {
    // Check for JWT token first
    const token = this.jwtService.get();
    if (!token) {
      return of(false);
    }

    // If user is already loaded, return true
    if (this.current) {
      return of(true);
    }

    // Otherwise, verify with server
    const url = `${this.apiUrl}/user`;
    return this.http.get<UserResponse>(url).pipe(
      tap((res) => {
        this.current = res.user;
      }),
      map(() => true),
      catchError(() => {
        // If verification fails, destroy token
        this.jwtService.destroy();
        return of(false);
      })
    );
  }

  /**
   * Ensure authentication status matches expected value
   * Used for route guards
   * @param expectedAuth - Expected authentication status
   * @returns Observable<boolean>
   */
  ensureAuthIs(expectedAuth: boolean): Observable<boolean> {
    return this.verifyAuth().pipe(
      map((authValid) => {
        if (authValid !== expectedAuth) {
          // Redirect to home if auth status doesn't match
          this.router.navigate(['/']);
          return false;
        }
        return true;
      })
    );
  }
}

