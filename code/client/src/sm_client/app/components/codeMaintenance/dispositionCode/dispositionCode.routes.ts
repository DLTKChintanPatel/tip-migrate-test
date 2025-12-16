import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dispositionCode.component').then(m => m.DispositionCode),
    children: [
      {
        path: '',
        redirectTo: 'dispositioncodequery',
        pathMatch: 'full'
      },
      {
        path: 'dispositioncodequery',
        loadComponent: () => import('./dispositionCodeQuery/dispositionCodeQuery.component').then(m => m.DispositionCodeQuery)
      },
      {
        path: 'dispositioncodelist',
        loadComponent: () => import('./dispositionCodeList/dispositionCodeList.component').then(m => m.DispositionCodeList)
      },
      {
        path: 'dispositioncodeformview',
        loadComponent: () => import('./dispositionCodeFormView/dispositionCodeFormView.component').then(m => m.DispositionCodeFormView)
      }
    ]
  }
];

export const dispositionCodeRoute = applyUnsavedChangesGuard(routes);
