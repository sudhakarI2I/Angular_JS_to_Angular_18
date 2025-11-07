import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Profile } from '../../models/profile.model';
import { ArticleQueryConfig } from '../../models/article.model';
import { ArticleListComponent } from '../../components/article-list/article-list.component';

/**
 * Profile Articles Component - Angular 18 Migration
 * 
 * Original: src/js/profile/profile-articles.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced $state with ActivatedRoute
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-profile-articles',
  standalone: true,
  imports: [CommonModule, ArticleListComponent],
  templateUrl: './profile-articles.component.html'
})
export class ProfileArticlesComponent implements OnInit {
  profile!: Profile;
  listConfig: ArticleQueryConfig = {
    type: 'all'
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Get profile from parent route
    this.route.parent?.data.subscribe((data) => {
      const profile = data['profile'] as Profile;
      if (profile) {
        this.profile = profile;
        
        // Check if this is favorites route
        const isFavorites = this.route.snapshot.data['favorites'] === true;
        
        if (isFavorites) {
          this.listConfig = {
            type: 'all',
            filters: { favorited: profile.username }
          };
        } else {
          this.listConfig = {
            type: 'all',
            filters: { author: profile.username }
          };
        }
      }
    });
  }
}

