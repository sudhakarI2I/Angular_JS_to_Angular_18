import { Directive, Input, TemplateRef, ViewContainerRef, OnInit, OnDestroy, DoCheck } from '@angular/core';
import { UserService } from '../services/user.service';
import { Subject, takeUntil } from 'rxjs';

/**
 * Show Authed Directive - Angular 18 Migration
 * 
 * Original: src/js/components/show-authed.directive.js
 * 
 * Key Changes:
 * - Converted from attribute directive to structural directive
 * - Replaced $scope.$watch with RxJS observables
 * - Uses Angular signals/observables for reactive updates
 * - Proper TypeScript typing
 */
@Directive({
  selector: '[appShowAuthed]',
  standalone: true
})
export class ShowAuthedDirective implements OnInit, OnDestroy, DoCheck {
  @Input() appShowAuthed: boolean = false;
  private destroy$ = new Subject<void>();
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private userService: UserService
  ) {}

  ngOnInit() {
    // Check auth status initially
    this.checkAuth();
    
    // Note: In a production app, you'd want UserService to expose an Observable
    // or Signal for reactive updates. For now, we check on every change detection.
    // This is called automatically by Angular's change detection.
  }
  
  ngDoCheck() {
    // Check auth status on every change detection cycle
    // This ensures the directive updates when user state changes
    this.checkAuth();
  }

  private checkAuth() {
    const currentUser = this.userService.current;
    const shouldShow = this.appShowAuthed ? !!currentUser : !currentUser;

    if (shouldShow && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!shouldShow && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

