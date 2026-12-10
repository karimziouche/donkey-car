import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';

export const routes: Routes = [
  { path: 'voitures', component: Catalogue },
  { path: '', redirectTo: 'voitures', pathMatch: 'full' },
];
