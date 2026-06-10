import { Routes } from '@angular/router';

export const tcSessionVariablesRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./tcSessionVariables.component').then(m => m.TcSessionVariables)
  }
];
