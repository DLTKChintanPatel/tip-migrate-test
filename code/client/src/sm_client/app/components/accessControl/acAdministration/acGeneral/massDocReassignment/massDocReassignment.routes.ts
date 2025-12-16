import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./massDocReassignment.component').then(m => m.MassDocReassignment),
    children: [
      {
        path: '',
        redirectTo: 'massdocreassignmentquery',
        pathMatch: 'full'
      },
      {
        path: 'massdocreassignmentquery',
        loadComponent: () => import('./massDocReassignmentQuery/massDocReassignmentQuery.component').then(m => m.MassDocReassignmentQuery)
      },
      {
        path: 'massdocreassignmentlist',
        loadComponent: () => import('./massDocReassignmentList/massDocReassignmentList.component').then(m => m.MassDocReassignmentList)
      },
      {
        path: 'massdocreassignmentformview',
        loadComponent: () => import('./massDocReassignmentFormView/massDocReassignmentFormView.component').then(m => m.MassDocReassignmentFormView)
      }
    ]
  }
];

export const MassDocReassignmentRoute = applyUnsavedChangesGuard(routes);
