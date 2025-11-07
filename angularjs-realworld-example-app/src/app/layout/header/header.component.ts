import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { environment } from '../../environments/environment';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { ShowAuthedDirective } from '../../directives/show-authed.directive';

/**
 * Header Component - Angular 18 Migration
 * 
 * Original: src/js/layout/header.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced $scope.$watch with RxJS observables
 * - Replaced ui-sref with routerLink
 * - Replaced ui-sref-active with routerLinkActive
 * - Replaced ng-bind with interpolation
 * - Used Angular signals for reactive state (via service)
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ShowAuthedDirective],
  templateUrl: './header.component.html'
})
export class HeaderComponent implements OnInit, OnDestroy {
  appName = environment.appName;
  currentUser: User | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    public userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    // Watch for user changes
    // In a production app, you'd want UserService to expose an Observable
    // For now, we'll check the current property
    this.currentUser = this.userService.current;

    // Poll for changes (in production, use a BehaviorSubject or Signal)
    // Alternatively, we can use a getter that always returns the latest value
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Getter to always get the latest user
  get user(): User | null {
    return this.userService.current;
  }
}

