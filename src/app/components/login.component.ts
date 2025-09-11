import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { signIn, signUp, signOut, getCurrentUser } from 'aws-amplify/auth';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Login</h2>
    <form (ngSubmit)="signInUser()">
      <input [(ngModel)]="username" name="username" placeholder="Email" />
      <input [(ngModel)]="password" name="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>

    <h2>Sign Up</h2>
    <form (ngSubmit)="signUpUser()">
      <input [(ngModel)]="newUsername" name="newUsername" placeholder="Email" />
      <input [(ngModel)]="newPassword" name="newPassword" type="password" placeholder="Password" />
      <button type="submit">Sign Up</button>
    </form>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  newUsername = '';
  newPassword = '';

  async signInUser() {
    try {
      const user = await signIn({ username: this.username, password: this.password });
      console.log('✅ Signed in', user);
      window.location.href = '/home';
    } catch (err) {
      console.error('❌ Sign in error', err);
    }
  }

  async signUpUser() {
    try {
      const user = await signUp({
        username: this.newUsername,
        password: this.newPassword,
        options: { userAttributes: { email: this.newUsername } }
      });
      console.log('✅ Sign up success', user);
    } catch (err) {
      console.error('❌ Sign up error', err);
    }
  }
}
