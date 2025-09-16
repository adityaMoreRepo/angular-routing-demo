import { Routes } from '@angular/router';
import { HomeComponent } from './home.component/home.component';
import { AboutComponent } from './about.component/about.component';
import { RoutingDemo } from './components/routing-demo/routing-demo';
import { UserProfile } from './components/user-profile/user-profile';
import { SearchDemo } from './components/search-demo/search-demo';
// import { EditUser } from './components/user-profile/edit-user/edit-user';
import { UserSettings } from './components/user-profile/user-settings/user-settings';
import { authGuard } from './guards/auth.guards';
import { ContactForm } from './components/contact-form/contact-form';
import { ReactiveFormDemo } from './components/reactive-form-demo/reactive-form-demo';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'routing', loadComponent: () => import('./components/routing-demo/routing-demo').then(m => m.RoutingDemo) },
  {
    path: 'routing/user/:id', component: UserProfile,
    children: [
      { path: '', redirectTo: 'edit', pathMatch: 'full' },
      { path: 'edit', loadComponent: () => import('./components/user-profile/edit-user/edit-user').then(m => m.EditUser) },
      { path: 'settings', component: UserSettings, canActivate: [authGuard] },
    ]
  },
  { path: 'routing/search', component: SearchDemo },
  { path: 'forms', component: ContactForm},
  { path: 'reactive-forms', component: ReactiveFormDemo},
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
