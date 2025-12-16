import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./preventionControl.component').then(m => m.PreventionControl),
    children: [
      {
        path: '',
        redirectTo: 'preventioncontrolquery',
        pathMatch: 'full'
      },
      {
        path: 'preventioncontrolquery',
        loadComponent: () => import('./preventionControlQuery/preventionControlQuery.component').then(m => m.PreventionControlQuery)
      },
      {
        path: 'preventioncontrollist',
        loadComponent: () => import('./preventionControlList/preventionControlList.component').then(m => m.PreventionControlList)
      },
      {
        path: 'preventioncontrolformview',
        loadComponent: () => import('./preventionControlFormView/preventionControlFormView.component').then(m => m.PreventionControlFormView)
      }
    ]
  }
];

export const preventionControlRoute = applyUnsavedChangesGuard(routes);
