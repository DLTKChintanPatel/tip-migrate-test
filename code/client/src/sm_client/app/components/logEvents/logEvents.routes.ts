import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./logEvents.component').then(m => m.LogEvents),
    children: [
      {
        path: '',
        redirectTo: 'logeventsquery',
        pathMatch: 'full'
      },
      {
        path: 'logeventsquery',
        loadComponent: () => import('./logEventsQuery/logEventsQuery.component').then(m => m.LogEventsQuery)
      },
      {
        path: 'logeventslist',
        loadComponent: () => import('./logEventsList/logEventsList.component').then(m => m.LogEventsList)
      },
      {
        path: 'logeventslogevent',
        loadComponent: () => import('./logEventsLogEvent/logEventsLogEvent.component').then(m => m.LogEventsLogEvent)
      }
    ]
  }
];

export const logEventsRoute = applyUnsavedChangesGuard(routes);
