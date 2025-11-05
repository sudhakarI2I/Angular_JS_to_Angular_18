import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { UserService } from '../services/user.service';

/**
 * Auth Guard - Angular 18 Migration
 * 
 * Replaces route resolves with Angular guards
 * Ensures user is authenticated before accessing protected routes
 */
export const authGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);

  return userService.ensureAuthIs(true).pipe(
    take(1),
    map((isAuthenticated) => {
      if (!isAuthenticated) {
        router.navigate(['/']);
        return false;
      }
      return true;
    })
  );
};

/**
 * No Auth Guard - Angular 18 Migration
 * 
 * Ensures user is NOT authenticated (for login/register pages)
 */
export const noAuthGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);

  return userService.ensureAuthIs(false).pipe(
    take(1),
    map((shouldAllow) => {
      if (!shouldAllow) {
        router.navigate(['/']);
        return false;
      }
      return true;
    })
  );
};

