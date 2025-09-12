import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import {
  signIn,
  resetPassword,
  confirmResetPassword,
  getCurrentUser,
  fetchUserAttributes
} from 'aws-amplify/auth';
import { loginSuccess, authError } from '../core/store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  template: `
    <h2>Login</h2>
    <form (ngSubmit)="signInUser()">
      <input [(ngModel)]="username" name="username" placeholder="Email or Username" required />
      <input [(ngModel)]="password" name="password" type="password" placeholder="Password" required />
      <button type="submit">Login</button>
    </form>

    <p>Don’t have an account? <a routerLink="/signup">Sign up</a></p>
    <button (click)="showForgotPasswordForm = true">Forgot Password?</button>

    @if (showForgotPasswordForm && !awaitingPasswordReset) {
      <div>
        <h3>Reset Password</h3>
        <input [(ngModel)]="forgotUsername" name="forgotUsername" placeholder="Email" />
        <button (click)="sendResetCode()">Send Reset Code</button>
      </div>
    }

    @if (awaitingPasswordReset) {
      <div>
        <h3>Enter Reset Code</h3>
        <input [(ngModel)]="resetCode" name="resetCode" placeholder="Reset Code" />
        <input [(ngModel)]="newResetPassword" name="newResetPassword" type="password" placeholder="New Password" />
        <button (click)="confirmNewPassword()">Confirm New Password</button>
      </div>
    }
  `
})
export class LoginComponent implements OnInit {
  private router = inject(Router);
  private store = inject(Store);

  username = '';
  password = '';

  showForgotPasswordForm = false;
  forgotUsername = '';
  awaitingPasswordReset = false;
  resetCode = '';
  newResetPassword = '';

  async ngOnInit() {
    try {
      await getCurrentUser();
      this.router.navigate(['/home']);
    } catch { }
  }

  async signInUser() {
    try {
      await signIn({ username: this.username, password: this.password });
      const currentUser = await getCurrentUser();

      // fetch may include undefined values
      const raw = await fetchUserAttributes();

      // normalize to Record<string, string>
      const attributes = Object.fromEntries(
        Object.entries(raw).filter(([, v]) => v != null)
      ) as Record<string, string>;

      this.store.dispatch(
        loginSuccess({
          username: currentUser.username,
          attributes
        })
      );

      this.router.navigate(['/home']);
    } catch (err) {
      this.store.dispatch(authError({ message: (err as any).message }));
      alert('Error signing in: ' + (err as any).message);
    }
  }

  async sendResetCode() {
    try {
      await resetPassword({ username: this.forgotUsername });
      this.awaitingPasswordReset = true;
      alert('We sent a reset code to your email.');
    } catch (err) {
      alert('Error sending reset code: ' + (err as any).message);
    }
  }

  async confirmNewPassword() {
    try {
      await confirmResetPassword({
        username: this.forgotUsername,
        confirmationCode: this.resetCode,
        newPassword: this.newResetPassword
      });
      this.awaitingPasswordReset = false;
      this.showForgotPasswordForm = false;
      alert('Password reset successful! Please log in.');
    } catch (err) {
      alert('Error resetting password: ' + (err as any).message);
    }
  }
}
