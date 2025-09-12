import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
    selector: 'app-root',
  standalone: true,
    imports: [RouterOutlet, RouterLink],
    template: `
    <nav>
      <ul>
        @if (!(isLoggedIn)) {
          <li><a routerLink="/login">Login</a></li>
          <li><a routerLink="/signup">Signup</a></li>
        }
        @if (isLoggedIn) {
          <li><a routerLink="/home">Home</a></li>
          <li><a (click)="logout()" style="cursor: pointer;">Logout</a></li>
        }
      </ul>
    </nav>

    <router-outlet></router-outlet>
  `,
    styles: [`
    nav {
      background: #f3f3f3;
      padding: 0.75rem;
    }
    ul {
      display: flex;
      list-style: none;
      gap: 1rem;
      margin: 0;
      padding: 0;
    }
    a {
      text-decoration: none;
      color: #007bff;
    }
  `]
})
export class AppComponent implements OnInit {
  isLoggedIn = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    // subscribe to login state
    this.authService.isLoggedIn$.subscribe((state) => {
      this.isLoggedIn = state;

      if (state && (this.router.url === '/login' || this.router.url === '/signup')) {
        this.router.navigate(['/home']);
      }
    });
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}
