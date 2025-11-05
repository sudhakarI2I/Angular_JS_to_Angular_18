import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user.service';
import { UserCredentials } from '../models/user.model';
import { ListErrorsComponent } from '../components/list-errors/list-errors.component';

/**
 * Auth Component - Angular 18 Migration
 * 
 * Original: src/js/auth/auth.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced $state with Router and ActivatedRoute
 * - Replaced promises with RxJS Observables
 * - Replaced ng-model with [(ngModel)]
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, ListErrorsComponent],
  templateUrl: './auth.component.html'
})
export class AuthComponent implements OnInit {
  title = '';
  authType: 'login' | 'register' = 'login';
  isSubmitting = false;
  errors: { [key: string]: string[] } | null = null;
  formData: UserCredentials = {
    email: '',
    password: '',
    username: ''
  };

  constructor(
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Get auth type from route data
    this.route.data.subscribe((data) => {
      this.authType = data['authType'] || 'login';
      this.title = this.authType === 'login' ? 'Sign in' : 'Sign up';
    });
  }

  submitForm() {
    this.isSubmitting = true;
    this.errors = null;

    // Prepare credentials based on auth type
    const credentials: UserCredentials = {
      email: this.formData.email,
      password: this.formData.password
    };

    if (this.authType === 'register') {
      credentials.username = this.formData.username;
    }

    this.userService.attemptAuth(this.authType, credentials).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err.error?.errors) {
          this.errors = err.error.errors;
        } else {
          this.errors = { general: ['An error occurred'] };
        }
      }
    });
  }
}

