import { Routes } from '@angular/router';
import { AddResidenceComponent } from './components/add-residence/add-reservation.component';
import { ListResidenceComponent } from './components/list-residence/list-reservation.component';
import { ResidenceDetailComponent } from './components/residence-detail/reservation-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'add', component: AddResidenceComponent },
  { path: 'list', component: ListResidenceComponent },
  { path: 'residences/:id', component: ResidenceDetailComponent },
  { path: '**', redirectTo: 'list' },
];
