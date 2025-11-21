import { Routes } from '@angular/router';

export const ServerLogMaintenanceRoute: Routes = [
  {
    path: 'serverlogmaintenance',
    loadComponent: () => import('./serverLogMaintenance.component').then(m => m.ServerLogMaintenance)
  }
];
