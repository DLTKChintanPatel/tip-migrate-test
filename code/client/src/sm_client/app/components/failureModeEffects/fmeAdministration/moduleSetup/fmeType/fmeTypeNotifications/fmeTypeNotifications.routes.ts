import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeTypeNotifications.component').then(m => m.FmeTypeNotificationsComponent),
    children: [
      {
        path: '',
        redirectTo: 'fmenotification',
        pathMatch: 'full'
      },
      {
        path: 'fmenotification',
        loadComponent: () => import('./fmeNotification/fmeNotification.component').then(m => m.FmeNotificationComponent)
      },
      {
        path: 'fmetypeescalation',
        loadComponent: () => import('./fmeEscalation/fmeEscalation.component').then(m => m.FmeEscalationComponent)
      }
    ]
  }
];

export const FmeTypeNotificationsRoutes = applyUnsavedChangesGuard(routes);
