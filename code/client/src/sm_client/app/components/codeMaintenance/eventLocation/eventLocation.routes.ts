import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Event Location Screen Routes (Tier 3)
 *
 * Defines routes for the Event Location screen and its child views.
 * Colocated with the eventLocation component for better maintainability.
 * Used by Complaint Handling (CH) module.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./eventLocation.component').then(m => m.EventLocation),
    children: [
      {
        path: '',
        redirectTo: 'eventlocationquery',
        pathMatch: 'full'
      },
      {
        path: 'eventlocationquery',
        loadComponent: () => import('./eventLocationQuery/eventLocationQuery.component').then(m => m.EventLocationQuery)
      },
      {
        path: 'eventlocationlist',
        loadComponent: () => import('./eventLocationList/eventLocationList.component').then(m => m.EventLocationList)
      },
      {
        path: 'eventlocationformview',
        loadComponent: () => import('./eventLocationFormView/eventLocationFormView.component').then(m => m.EventLocationFormView)
      }
    ]
  }
];

export const EventLocationRoute = applyUnsavedChangesGuard(routes);
