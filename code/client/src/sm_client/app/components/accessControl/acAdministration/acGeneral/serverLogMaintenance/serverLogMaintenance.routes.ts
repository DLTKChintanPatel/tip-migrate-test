import { Routes } from '@angular/router';

export const ServerLogMaintenanceRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./serverLogMaintenance.component').then(m => m.ServerLogMaintenance)
  }
];
