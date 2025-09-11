import { Component } from '@angular/core';
import { signOut } from 'aws-amplify/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h1>Welcome Home!</h1>
    <button (click)="logout()">Logout</button>
  `
})
export class HomeComponent {
  async logout() {
    await signOut();
    window.location.href = '/login';
  }
}
