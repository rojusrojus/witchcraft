import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { Amplify } from 'aws-amplify';
import awsExports from './aws-exports';

// ✅ Configure Amplify with Cognito
Amplify.configure(awsExports);

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));
