import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskTypeNotifications.component').then(m => m.RskTypeNotificationsComponent),
    children: [
      {
        path: '',
        redirectTo: 'rsktypenotification',
        pathMatch: 'full'
      },
      {
        path: 'rsktypenotification',
        loadComponent: () => import('./rskTypeNotification/rskTypeNotification.component').then(m => m.RskTypeNotificationComponent)
      },
      {
        path: 'rsktypeescalation',
        loadComponent: () => import('./rskTypeEscalation/rskTypeEscalation.component').then(m => m.RskTypeEscalationComponent)
      }
    ]
  }
];

export const RskTypeNotificationsRoute = applyUnsavedChangesGuard(routes);
