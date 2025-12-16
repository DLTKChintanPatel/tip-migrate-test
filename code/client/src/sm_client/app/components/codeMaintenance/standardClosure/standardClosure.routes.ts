import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./standardClosure.component').then(m => m.StandardClosure),
    children: [
      {
        path: '',
        redirectTo: 'standardclosurequery',
        pathMatch: 'full'
      },
      {
        path: 'standardclosurequery',
        loadComponent: () => import('./standardClosureQuery/standardClosureQuery.component').then(m => m.StandardClosureQuery)
      },
      {
        path: 'standardclosurelist',
        loadComponent: () => import('./standardClosureList/standardClosureList.component').then(m => m.StandardClosureList)
      },
      {
        path: 'standardclosureformview',
        loadComponent: () => import('./standardClosureFormView/standardClosureFormView.component').then(m => m.StandardClosureFormView)
      }
    ]
  }
];

export const standardClosureRoute = applyUnsavedChangesGuard(routes);
