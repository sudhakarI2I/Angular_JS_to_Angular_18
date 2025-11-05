import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterOutlet, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs';
import { environment } from './environments/environment';

/**
 * App Component - Angular 18 Migration
 * 
 * Main application component that handles:
 * - Page title updates (replaces app.run.js)
 * - Router outlet for all routes
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>'
})
export class AppComponent {
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private titleService: Title
  ) {
    // Set page title based on route (replaces app.run.js)
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let route = this.activatedRoute;
        while (route.firstChild) {
          route = route.firstChild;
        }
        return route;
      }),
      map(route => route.snapshot.data['title'])
    ).subscribe((title: string) => {
      this.setPageTitle(title);
    });
  }

  private setPageTitle(title?: string) {
    if (title) {
      this.titleService.setTitle(`${title} — ${environment.appName}`);
    } else {
      this.titleService.setTitle(environment.appName);
    }
  }
}

