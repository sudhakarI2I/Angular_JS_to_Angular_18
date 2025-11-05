import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { JwtService } from '../services/jwt.service';

/**
 * Auth Interceptor - Angular 18 Migration
 * 
 * Original: src/js/config/auth.interceptor.js
 * 
 * Key Changes:
 * - Converted from AngularJS interceptor to Angular HTTP Interceptor
 * - Implemented HttpInterceptor interface
 * - Replaced $window with direct window access
 * - Used RxJS operators for error handling
 * - Added proper TypeScript typing
 */
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private readonly apiUrl = environment.apiUrl;

  constructor(private jwtService: JwtService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Clone request and add Authorization header if token exists and URL is API endpoint
    if (request.url.startsWith(this.apiUrl)) {
      const token = this.jwtService.get();
      if (token) {
        request = request.clone({
          setHeaders: {
            Authorization: `Token ${token}`
          }
        });
      }
    }

    // Handle response and errors
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // Handle 401 Unauthorized
        if (error.status === 401) {
          // Clear JWT token
          this.jwtService.destroy();
          // Reload page (similar to AngularJS behavior)
          window.location.reload();
        }
        return throwError(() => error);
      })
    );
  }
}

