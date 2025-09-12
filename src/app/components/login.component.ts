import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { signIn, resetPassword, confirmResetPassword } from 'aws-amplify/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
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
export class LoginComponent {
  username = '';
  password = '';

  showForgotPasswordForm = false;
  forgotUsername = '';
  awaitingPasswordReset = false;
  resetCode = '';
  newResetPassword = '';

  async signInUser() {
    try {
      const user = await signIn({ username: this.username, password: this.password });
      console.log('✅ Signed in', user);
      window.location.href = '/home';
    } catch (err) {
      console.error('❌ Sign in error', err);
      alert('Error signing in: ' + (err as any).message);
    }
  }

  async sendResetCode() {
    try {
      await resetPassword({ username: this.forgotUsername });
      console.log('📨 Reset code sent');
      this.awaitingPasswordReset = true;
      alert('We sent a reset code to your email.');
    } catch (err) {
      console.error('❌ Error sending reset code', err);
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
      console.log('✅ Password reset successful');
      this.awaitingPasswordReset = false;
      this.showForgotPasswordForm = false;
      alert('Password reset successful! Please log in with your new password.');
    } catch (err) {
      console.error('❌ Error resetting password', err);
      alert('Error resetting password: ' + (err as any).message);
    }
  }
}
