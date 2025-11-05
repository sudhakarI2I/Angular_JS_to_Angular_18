# AngularJS to Angular 18 Migration Guide

This document provides a comprehensive guide to the migration from AngularJS to Angular 18.

## 📋 Migration Overview

This migration converts the RealWorld example app (Conduit) from AngularJS 1.5+ to Angular 18 using:
- **Standalone Components** (no NgModules)
- **TypeScript** for type safety
- **RxJS Observables** instead of promises
- **Angular Router** instead of UI-Router
- **Modern Angular patterns** and best practices

## 🏗️ Project Structure

### AngularJS Structure (Original)
```
src/js/
├── app.js
├── config/
├── services/
├── components/
├── home/
├── auth/
├── article/
├── profile/
├── settings/
└── editor/
```

### Angular 18 Structure (New)
```
src/app/
├── environments/
├── models/
├── services/
├── interceptors/
├── guards/
├── resolvers/
├── directives/
├── components/
├── layout/
├── home/
├── auth/
├── article/
├── profile/
├── settings/
└── editor/
```

## 🔄 Key Conversion Patterns

### 1. Services

**AngularJS:**
```javascript
export default class User {
  constructor(JWT, AppConstants, $http, $state, $q) {
    this._JWT = JWT;
    this._$http = $http;
  }
  
  attemptAuth(type, credentials) {
    return this._$http({...}).then(...);
  }
}
```

**Angular 18:**
```typescript
@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(
    private http: HttpClient,
    private jwtService: JwtService
  ) {}
  
  attemptAuth(type: 'login' | 'register', credentials: UserCredentials): Observable<UserResponse> {
    return this.http.post<UserResponse>(...).pipe(...);
  }
}
```

### 2. Components

**AngularJS:**
```javascript
class HomeCtrl {
  constructor(User, Tags, AppConstants, $scope) {
    this.appName = AppConstants.appName;
    Tags.getAll().then((tags) => {
      this.tags = tags;
    });
  }
}
```

**Angular 18:**
```typescript
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  appName = environment.appName;
  
  constructor(
    private tagsService: TagsService
  ) {}
  
  ngOnInit() {
    this.tagsService.getAll().subscribe({
      next: (tags) => this.tags = tags
    });
  }
}
```

### 3. Routing

**AngularJS (UI-Router):**
```javascript
$stateProvider
  .state('app.home', {
    url: '/',
    controller: 'HomeCtrl',
    templateUrl: 'home/home.html',
    resolve: {
      auth: function(User) {
        return User.verifyAuth();
      }
    }
  });
```

**Angular 18:**
```typescript
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard],
    title: 'Home'
  }
];
```

### 4. HTTP Interceptors

**AngularJS:**
```javascript
function authInterceptor(JWT, AppConstants, $window, $q) {
  return {
    request: function(config) {
      if(config.url.indexOf(AppConstants.api) === 0 && JWT.get()) {
        config.headers.Authorization = 'Token ' + JWT.get();
      }
      return config;
    }
  };
}
```

**Angular 18:**
```typescript
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (request.url.startsWith(this.apiUrl)) {
      const token = this.jwtService.get();
      if (token) {
        request = request.clone({
          setHeaders: { Authorization: `Token ${token}` }
        });
      }
    }
    return next.handle(request);
  }
}
```

### 5. Directives

**AngularJS:**
```javascript
function ShowAuthed(User) {
  return {
    restrict: 'A',
    link: function(scope, element, attrs) {
      scope.$watch('User.current', function(val) {
        if (val) {
          element.css({ display: attrs.showAuthed === 'true' ? 'inherit' : 'none' });
        }
      });
    }
  };
}
```

**Angular 18:**
```typescript
@Directive({
  selector: '[appShowAuthed]',
  standalone: true
})
export class ShowAuthedDirective implements OnInit {
  @Input() appShowAuthed: boolean = false;
  
  ngOnInit() {
    const currentUser = this.userService.current;
    const shouldShow = this.appShowAuthed ? !!currentUser : !currentUser;
    // Show/hide based on auth status
  }
}
```

## 📝 Template Syntax Changes

| AngularJS | Angular 18 |
|-----------|------------|
| `ng-bind="value"` | `{{ value }}` or `[textContent]="value"` |
| `ng-model="value"` | `[(ngModel)]="value"` |
| `ng-repeat="item in items"` | `*ngFor="let item of items"` |
| `ng-show="condition"` | `*ngIf="condition"` |
| `ng-hide="condition"` | `*ngIf="!condition"` |
| `ng-click="method()"` | `(click)="method()"` |
| `ng-class="{active: condition}"` | `[class.active]="condition"` |
| `ui-sref="state"` | `routerLink="/path"` |
| `ui-view` | `<router-outlet>` |

## 🔧 Configuration Files

### Environment Configuration
- **Original:** `src/js/config/app.constants.js`
- **New:** `src/app/environments/environment.ts`

### HTTP Interceptors
- **Original:** Registered in `app.config.js` via `$httpProvider.interceptors.push()`
- **New:** Registered in `app.config.ts` via `HTTP_INTERCEPTORS` provider

### Routing
- **Original:** Multiple route config files (`home.config.js`, `auth.config.js`, etc.)
- **New:** Single `app.routes.ts` file with lazy loading

## 🚀 Running the Application

### Prerequisites
```bash
npm install
```

### Development
```bash
ng serve
```

### Production Build
```bash
ng build --configuration production
```

## 📚 Key Improvements

1. **Type Safety:** Full TypeScript support with interfaces and types
2. **Performance:** Lazy loading, OnPush change detection, standalone components
3. **Modern Patterns:** RxJS Observables, Signals (where applicable), async/await
4. **Better DX:** Better IDE support, tree-shaking, AOT compilation
5. **Maintainability:** Cleaner code structure, better separation of concerns

## 🔍 Migration Checklist

- [x] Core services (JWT, User)
- [x] HTTP interceptor
- [x] Routing configuration
- [x] All services (Articles, Comments, Tags, Profile)
- [x] Layout components (Header, Footer, App Layout)
- [x] Home component and related components
- [x] Auth component
- [ ] Settings component
- [ ] Editor component
- [ ] Article detail component
- [ ] Profile components
- [ ] Follow button component
- [ ] Comment components
- [ ] Article actions component

## 📖 Additional Resources

- [Angular Migration Guide](https://angular.io/guide/upgrade)
- [Angular Standalone Components](https://angular.io/guide/standalone-components)
- [Angular Router](https://angular.io/guide/router)
- [RxJS Documentation](https://rxjs.dev/)

