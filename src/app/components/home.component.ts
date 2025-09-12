// src/app/components/home.component.ts
import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { signOut } from 'aws-amplify/auth';
import { logout, AuthState } from '../core/store';
import { AsyncPipe } from '@angular/common'; // ✅ import AsyncPipe

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, AsyncPipe], // ✅ add AsyncPipe to imports
  template: `
    <h1>Welcome Home 🎉</h1>

    @if (user$ | async; as user) {
      <p>Hello, {{ user.username }} ({{ user.attributes['email'] }})</p>
      <h3>All Attributes:</h3>
      <ul>
        @for (attr of attributeKeys(user); track attr) {
          <li>{{ attr }}: {{ user.attributes[attr] }}</li>
        }
      </ul>
    }

    <button (click)="logoutUser()">Logout</button>
  `
})
export class HomeComponent {
  private store = inject(Store<{ auth: AuthState }>);
  private router = inject(Router);

  user$: Observable<AuthState['user']> = this.store.select((state) => state.auth.user);

  attributeKeys(user: { attributes: Record<string, string> }): string[] {
    return Object.keys(user.attributes);
  }

  async logoutUser() {
    await signOut();
    this.store.dispatch(logout());
    this.router.navigate(['/login']);
  }
}
