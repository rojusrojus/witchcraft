import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="container">
      <h1>🔐 Angular + AWS Cognito Boilerplate</h1>
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .container {
      font-family: Arial, sans-serif;
      margin: 2rem;
    }
    h1 {
      font-size: 1.5rem;
      color: #333;
    }
    form {
      margin-bottom: 1rem;
    }
    input {
      display: block;
      margin-bottom: 0.5rem;
      padding: 0.5rem;
      width: 250px;
    }
    button {
      margin-right: 0.5rem;
      padding: 0.5rem 1rem;
    }
  `]
})
export class AppComponent {}
