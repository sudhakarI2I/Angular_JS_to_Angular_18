import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ProfileService } from '../services/profile.service';
import { Profile } from '../models/profile.model';

/**
 * Profile Resolver - Angular 18 Migration
 * 
 * Replaces UI-Router resolve blocks
 * Pre-loads profile data before route activation
 */
export const profileResolver: ResolveFn<Profile | null> = (route, state) => {
  const profileService = inject(ProfileService);
  const router = inject(Router);
  const username = route.paramMap.get('username');

  if (!username) {
    router.navigate(['/']);
    return of(null);
  }

  return profileService.get(username).pipe(
    catchError(() => {
      router.navigate(['/']);
      return of(null);
    })
  );
};

