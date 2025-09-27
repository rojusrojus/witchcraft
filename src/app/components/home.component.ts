import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { signOut } from 'aws-amplify/auth';
import { logout, AuthState } from '../core/store';
import { AsyncPipe } from '@angular/common';
import { selectUser, selectEmail, selectAttributeEntries } from '../core/selectors';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, AsyncPipe],
  template: `
    <h1>Welcome Home 🎉</h1>

    @if (user$ | async; as user) {
      <p>
        Hello, {{ user.username }}
        (@if (email$ | async; as email) { {{ email }} } @else { — })
      </p>

      <h3>All Attributes:</h3>
      <ul>
        @if (attributeEntries$ | async; as entries) {
          @for (pair of entries; track pair[0]) {
            <li>{{ pair[0] }}: {{ pair[1] }}</li>
          }
        }
      </ul>
    }

    <button (click)="logoutUser()">Logout</button>
  `
})
export class HomeComponent {
  private store = inject(Store<{ auth: AuthState }>);
  private router = inject(Router);

  user$ = this.store.select(selectUser);
  email$ = this.store.select(selectEmail);
  attributeEntries$ = this.store.select(selectAttributeEntries);

  async logoutUser() {
    await signOut();
    this.store.dispatch(logout());
    this.router.navigate(['/login']);
  }
}
