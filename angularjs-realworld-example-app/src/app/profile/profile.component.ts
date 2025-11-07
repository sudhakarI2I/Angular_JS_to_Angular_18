import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user.service';
import { Profile } from '../models/profile.model';
import { FollowBtnComponent } from '../components/follow-btn/follow-btn.component';
import { RouterOutlet } from '@angular/router';

/**
 * Profile Component - Angular 18 Migration
 * 
 * Original: src/js/profile/profile.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced ui-view with router-outlet
 * - Replaced ui-sref with routerLink
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, FollowBtnComponent, RouterOutlet],
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  profile!: Profile;
  isUser = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit() {
    // Get profile from route resolver
    this.route.data.subscribe((data) => {
      const profile = data['profile'] as Profile;
      if (profile) {
        this.profile = profile;
        const currentUser = this.userService.current;
        this.isUser = currentUser ? currentUser.username === profile.username : false;
      }
    });
  }
}

