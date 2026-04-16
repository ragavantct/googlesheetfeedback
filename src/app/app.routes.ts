import { Routes } from '@angular/router';
import { FeedbackComponent } from './feedback/feedback';

export const routes: Routes = [
  { path: 'feedback', component: FeedbackComponent },
  { path: '', redirectTo: '/feedback', pathMatch: 'full' }
];
