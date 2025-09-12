import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';   // ✅ Router + RouterModule
import { signOut } from 'aws-amplify/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],  // ✅ add RouterModule
  template: `
    <h1>Welcome Home 🎉</h1>
    <button (click)="logout()">Logout</button>
  `
})
export class HomeComponent {
  constructor(private router: Router) {}

  async logout() {
    await signOut();
    this.router.navigate(['/login']);
  }
}
