import { Routes } from '@angular/router';

/**
 * FME Type Notifications Screen Routes (Tier 3)
 *
 * Defines routes for the FME Type Notifications screen and its child views.
 * Colocated with the fmeTypeNotifications component for better maintainability.
 */
export const FmeTypeNotificationsRoutes: Routes = [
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
