import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./events.component').then(m => m.EventsComponent),
    children: [
      {
        path: '',
        redirectTo: 'eventsquery',
        pathMatch: 'full'
      },
      {
        path: 'eventsquery',
        loadComponent: () => import('./eventsQuery/eventsQuery.component').then(m => m.EventsQueryComponent)
      },
      {
        path: 'eventslist',
        loadComponent: () => import('./eventsList/eventsList.component').then(m => m.EventsListComponent)
      },
      {
        path: 'eventsformview',
        loadComponent: () => import('./eventsFormView/eventsFormView.component').then(m => m.EventsFormViewComponent)
      },
      {
        path: 'eventspartnumberrelation',
        loadComponent: () => import('./eventsPartNumberRelation/eventsPartNumberRelation.component').then(m => m.EventsPartNumberRelationComponent)
      },
      {
        path: 'eventssegmentrelation',
        loadComponent: () => import('./eventsSegmentRelation/eventsSegmentRelation.component').then(m => m.EventsSegmentRelationComponent)
      },
      {
        path: 'eventsuiconfig',
        loadComponent: () => import('src/sm_client/app/components/logEvents/logEventsViewEvent/logEventsViewEvent.components').then(m => m.LogEventsViewEventComponent)
      }
    ]
  }
];

export const eventsRoute = applyUnsavedChangesGuard(routes);
