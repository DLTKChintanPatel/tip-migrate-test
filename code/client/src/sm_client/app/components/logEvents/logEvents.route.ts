// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const logEventsRoute: Routes = [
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
