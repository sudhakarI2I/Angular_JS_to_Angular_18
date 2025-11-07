import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

/**
 * JWT Service - Angular 18 Migration
 * 
 * Original: src/js/services/jwt.service.js
 * 
 * Changes:
 * - Converted from ES6 class to @Injectable service
 * - Replaced $window with direct localStorage access
 * - Replaced AppConstants with environment configuration
 * - Added proper TypeScript typing
 */
@Injectable({
  providedIn: 'root'
})
export class JwtService {
  private readonly jwtKey: string = environment.jwtKey;

  /**
   * Save JWT token to localStorage
   * @param token - JWT token string
   */
  save(token: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.jwtKey, token);
    }
  }

  /**
   * Get JWT token from localStorage
   * @returns JWT token string or null if not found
   */
  get(): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(this.jwtKey);
    }
    return null;
  }

  /**
   * Remove JWT token from localStorage
   */
  destroy(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.jwtKey);
    }
  }
}

