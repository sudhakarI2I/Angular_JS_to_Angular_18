import { Routes } from '@angular/router';
import { authGuard, noAuthGuard } from './guards/auth.guard';
import { articleResolver } from './resolvers/article.resolver';
import { profileResolver } from './resolvers/profile.resolver';
import { editorResolver } from './resolvers/editor.resolver';

/**
 * App Routes - Angular 18 Migration
 * 
 * Original: Multiple route config files (home.config.js, auth.config.js, etc.)
 * 
 * Key Changes:
 * - Consolidated all routes into a single routes file
 * - Converted UI-Router states to Angular Router routes
 * - Replaced resolves with route resolvers
 * - Replaced auth resolves with route guards
 * - Used lazy loading for better performance
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/app-layout/app-layout.component').then(m => m.AppLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
        title: 'Home'
      },
      {
        path: 'login',
        loadComponent: () => import('./auth/auth.component').then(m => m.AuthComponent),
        canActivate: [noAuthGuard],
        data: { authType: 'login' },
        title: 'Sign in'
      },
      {
        path: 'register',
        loadComponent: () => import('./auth/auth.component').then(m => m.AuthComponent),
        canActivate: [noAuthGuard],
        data: { authType: 'register' },
        title: 'Sign up'
      },
      {
        path: 'settings',
        loadComponent: () => import('./settings/settings.component').then(m => m.SettingsComponent),
        canActivate: [authGuard],
        title: 'Settings'
      },
      {
        path: 'article/:slug',
        loadComponent: () => import('./article/article.component').then(m => m.ArticleComponent),
        resolve: { article: articleResolver },
        title: 'Article'
      },
      {
        path: 'editor',
        loadComponent: () => import('./editor/editor.component').then(m => m.EditorComponent),
        canActivate: [authGuard],
        resolve: { article: editorResolver },
        title: 'Editor'
      },
      {
        path: 'editor/:slug',
        loadComponent: () => import('./editor/editor.component').then(m => m.EditorComponent),
        canActivate: [authGuard],
        resolve: { article: editorResolver },
        title: 'Editor'
      },
      {
        path: '@:username',
        loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent),
        resolve: { profile: profileResolver },
        children: [
          {
            path: '',
            loadComponent: () => import('./profile/profile-articles/profile-articles.component').then(m => m.ProfileArticlesComponent),
            title: 'Profile'
          },
          {
            path: 'favorites',
            loadComponent: () => import('./profile/profile-articles/profile-articles.component').then(m => m.ProfileArticlesComponent),
            data: { favorites: true },
            title: 'Favorites'
          }
        ]
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];

