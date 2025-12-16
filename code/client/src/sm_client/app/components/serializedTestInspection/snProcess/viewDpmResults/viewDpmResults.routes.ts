import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./viewDpmResults.component').then(m => m.ViewDpmResults),
    children: [
      {
        path: '',
        redirectTo: 'viewdpmresultsquery',
        pathMatch: 'full'
      },
      {
        path: 'viewdpmresultsquery',
        loadComponent: () => import('./viewDpmResultsQuery/viewDpmResultsQuery.component').then(m => m.ViewDpmResultsQuery)
      },
      {
        path: 'viewdpmresultslist',
        loadComponent: () => import('./viewDpmResultsList/viewDpmResultsList.component').then(m => m.ViewDpmResultsList)
      },
      {
        path: 'viewdpmresultsformview',
        loadComponent: () => import('./viewDpmResultsFormView/viewDpmResultsFormView.component').then(m => m.ViewDpmResultsFormView)
      },
      {
        path: 'viewdpmresultsiprecord',
        loadComponent: () => import('./viewDpmResultsIpRecord/viewDpmResultsIpRecord.component').then(m => m.ViewDpmResultsIpRecord)
      }
    ]
  }
];

export const viewDpmResultsRoute = applyUnsavedChangesGuard(routes);
