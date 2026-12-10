import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';
import { CarDetail } from './pages/car-detail/car-detail';

export const routes: Routes = [
  { path: 'voitures', component: Catalogue },
  { path: 'voitures/:id', component: CarDetail},
  { path: '', redirectTo: 'voitures', pathMatch: 'full' },
];
