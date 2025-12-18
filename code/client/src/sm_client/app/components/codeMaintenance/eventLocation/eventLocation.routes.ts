import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
