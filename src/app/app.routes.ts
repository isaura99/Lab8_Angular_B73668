import { Routes } from '@angular/router';

import { Contactos } from './contactos/contactos';

export const routes: Routes = [
  { path: '', redirectTo: 'contactos', pathMatch: 'full' },
  { path: 'contactos', component: Contactos },
  { path: '**', redirectTo: 'contactos' }
];
