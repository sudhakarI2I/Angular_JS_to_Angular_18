import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../environments/environment';
import { UserService } from '../services/user.service';
import { TagsService } from '../services/tags.service';
import { ArticleQueryConfig } from '../models/article.model';
import { ArticleListComponent } from '../components/article-list/article-list.component';
import { ShowAuthedDirective } from '../directives/show-authed.directive';

/**
 * Home Component - Angular 18 Migration
 * 
 * Original: src/js/home/home.controller.js
 * 
 * Key Changes:
 * - Converted from AngularJS controller to standalone Angular component
 * - Replaced $scope.$broadcast with component communication via @Input/@Output
 * - Replaced promises with RxJS Observables
 * - Replaced ng-repeat with *ngFor
 * - Used proper TypeScript typing
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ArticleListComponent, ShowAuthedDirective],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  appName = environment.appName;
  tags: string[] = [];
  tagsLoaded = false;
  listConfig: ArticleQueryConfig = {
    type: 'all',
    filters: {
      tag: ""
    }
  };

  constructor(
    private userService: UserService,
    private tagsService: TagsService
  ) {}

  ngOnInit() {
    // Get list of all tags
    this.tagsService.getAll().subscribe({
      next: (tags) => {
        this.tagsLoaded = true;
        this.tags = tags;
      },
      error: () => {
        this.tagsLoaded = true;
      }
    });

    // Set current list to either feed or all, depending on auth status
    this.listConfig = {
      type: this.userService.current ? 'feed' : 'all'
    };
  }

  changeList(newList: ArticleQueryConfig) {
    this.listConfig = { ...newList };
  }

  changeListByTag(tagName: string) {
    this.changeList({ type: 'all', filters: { tag: tagName } });
  }
}

