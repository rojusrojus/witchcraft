import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';   // ✅ Router + RouterModule
import {
  signUp,
  confirmSignUp,
  resendSignUpCode,
  signIn,
  getCurrentUser
} from 'aws-amplify/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterModule],  // ✅ add RouterModule
  template: `
    <h2>Sign Up</h2>
    <form (ngSubmit)="signUpUser()">
      <label>Username</label>
      <input [(ngModel)]="newUsername" name="newUsername" required />

      <label>Email</label>
      <input [(ngModel)]="newEmail" name="newEmail" type="email" required />

      <label>Password</label>
      <input [(ngModel)]="newPassword" name="newPassword" type="password" required />

      <label>Confirm Password</label>
      <input [(ngModel)]="confirmPassword" name="confirmPassword" type="password" required />

      <button type="submit">Sign up</button>
    </form>

    <p>Already have an account? <a routerLink="/login">Sign in</a></p>

    @if (awaitingConfirmation) {
      <div>
        <h3>Confirm Account</h3>
        <input [(ngModel)]="confirmationCode" name="confirmationCode" placeholder="Code" />
        <button (click)="confirmUser()">Confirm</button>
        <button (click)="resendCode()">Resend Code</button>
      </div>
    }
  `
})
export class SignupComponent implements OnInit {
  newUsername = '';
  newEmail = '';
  newPassword = '';
  confirmPassword = '';
  confirmationCode = '';
  awaitingConfirmation = false;

  constructor(private router: Router) {}

  async ngOnInit() {
    try {
      await getCurrentUser();
      this.router.navigate(['/home']); // already logged in
    } catch {}
  }

  async signUpUser() {
    if (this.newPassword !== this.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    try {
      await signUp({
        username: this.newUsername,
        password: this.newPassword,
        options: { userAttributes: { email: this.newEmail } }
      });
      this.awaitingConfirmation = true;
    } catch (err) {
      alert('Error signing up: ' + (err as any).message);
    }
  }

  async confirmUser() {
    try {
      await confirmSignUp({ username: this.newUsername, confirmationCode: this.confirmationCode });
      await signIn({ username: this.newUsername, password: this.newPassword });
      this.router.navigate(['/home']);
    } catch (err) {
      alert('Error confirming: ' + (err as any).message);
    }
  }

  async resendCode() {
    try {
      await resendSignUpCode({ username: this.newUsername });
      alert('Code resent to your email.');
    } catch (err) {
      alert('Error resending code: ' + (err as any).message);
    }
  }
}
