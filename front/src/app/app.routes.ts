import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalogue } from './pages/catalogue/catalogue';
import { CarDetail } from './pages/car-detail/car-detail';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'voitures', component: Catalogue },
  { path: 'voitures/:id', component: CarDetail},
];
