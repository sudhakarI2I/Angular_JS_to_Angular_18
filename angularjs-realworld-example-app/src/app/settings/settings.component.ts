import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';
import { ListErrorsComponent } from '../components/list-errors/list-errors.component';

/**
 * Settings Component - Angular 18 Migration
 * 
 * Original: src/js/settings/settings.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced $state with Router
 * - Replaced promises with RxJS Observables
 * - Replaced ng-model with [(ngModel)]
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, ListErrorsComponent],
  templateUrl: './settings.component.html'
})
export class SettingsComponent implements OnInit {
  formData: Partial<User> & { password?: string } = {
    email: '',
    bio: '',
    image: '',
    username: '',
    password: ''
  };
  isSubmitting = false;
  errors: { [key: string]: string[] } | null = null;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    // Initialize form with current user data
    const currentUser = this.userService.current;
    if (currentUser) {
      this.formData = {
        email: currentUser.email || '',
        bio: currentUser.bio || '',
        image: currentUser.image || '',
        username: currentUser.username || '',
        password: ''
      };
    }
  }

  submitForm() {
    this.isSubmitting = true;
    this.errors = null;

    // Remove password if empty
    const updateData = { ...this.formData };
    if (!updateData.password) {
      delete updateData.password;
    }

    this.userService.update(updateData).subscribe({
      next: (user) => {
        this.router.navigate(['/@', user.username]);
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

  logout() {
    this.userService.logout();
  }
}

