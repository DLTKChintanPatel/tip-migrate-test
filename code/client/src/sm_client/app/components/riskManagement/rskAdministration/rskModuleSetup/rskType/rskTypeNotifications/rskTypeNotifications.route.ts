import { Routes } from '@angular/router';

export const RskTypeNotificationsRoute: Routes = [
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
