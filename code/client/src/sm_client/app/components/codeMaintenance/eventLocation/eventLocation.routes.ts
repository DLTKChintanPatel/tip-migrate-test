import { Routes } from '@angular/router';

export const EventLocationRoute: Routes = [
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
