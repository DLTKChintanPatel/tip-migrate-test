import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Source Code Screen Routes (Tier 3)
 *
 * Defines routes for the Source Code screen and its child views.
 * Colocated with the sourceCode component for better maintainability.
 * Used by Complaint Handling (CH) module.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./sourceCode.component').then(m => m.SourceCode),
    children: [
      {
        path: '',
        redirectTo: 'sourcecodequery',
        pathMatch: 'full'
      },
      {
        path: 'sourcecodequery',
        loadComponent: () => import('./sourceCodeQuery/sourceCodeQuery.component').then(m => m.SourceCodeQuery)
      },
      {
        path: 'sourcecodelist',
        loadComponent: () => import('./sourceCodeList/sourceCodeList.component').then(m => m.SourceCodeList)
      },
      {
        path: 'sourcecodeformview',
        loadComponent: () => import('./sourceCodeFormView/sourceCodeFormView.component').then(m => m.SourceCodeFormView)
      }
    ]
  }
];

export const SourceCodeRoute = applyUnsavedChangesGuard(routes);
