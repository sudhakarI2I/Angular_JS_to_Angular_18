import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProfileService } from '../../services/profile.service';
import { UserService } from '../../services/user.service';
import { Profile } from '../../models/profile.model';

/**
 * Follow Button Component - Angular 18 Migration
 * 
 * Original: src/js/components/buttons/follow-btn.component.js
 * 
 * Key Changes:
 * - Converted from AngularJS component to standalone Angular component
 * - Replaced promises with RxJS Observables
 * - Replaced $state with Router
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-follow-btn',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './follow-btn.component.html'
})
export class FollowBtnComponent {
  @Input() user!: Profile;
  isSubmitting = false;

  constructor(
    private profileService: ProfileService,
    private userService: UserService,
    private router: Router
  ) {}

  submit() {
    this.isSubmitting = true;

    if (!this.userService.current) {
      this.router.navigate(['/register']);
      return;
    }

    if (this.user.following) {
      this.profileService.unfollow(this.user.username).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.user.following = false;
        },
        error: () => {
          this.isSubmitting = false;
        }
      });
    } else {
      this.profileService.follow(this.user.username).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.user.following = true;
        },
        error: () => {
          this.isSubmitting = false;
        }
      });
    }
  }
}

