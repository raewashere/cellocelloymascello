import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { PrivacyPageComponent } from './pages/privacy/privacy-page.component';
import { NotFoundPageComponent } from './pages/not-found/not-found-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, pathMatch: 'full' },
  { path: 'privacidad', component: PrivacyPageComponent },
  { path: '404', component: NotFoundPageComponent },
  { path: '**', component: NotFoundPageComponent },
];
