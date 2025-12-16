import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./chLetterType.component').then(m => m.ChLetterType),
    children: [
      {
        path: '',
        redirectTo: 'chlettertypelist',
        pathMatch: 'full'
      },
      {
        path: 'chlettertypelist',
        loadComponent: () => import('./chLetterTypeList/chLetterTypeList.component').then(m => m.ChLetterTypeList)
      },
      {
        path: 'chlettertypegeneral',
        loadComponent: () => import('./chLetterTypeGeneral/chLetterTypeGeneral.component').then(m => m.ChLetterTypeGeneral)
      },
      {
        path: 'chlettertypeintroduction',
        loadComponent: () => import('./chLetterTypeIntroduction/chLetterTypeIntroduction.component').then(m => m.ChLetterTypeIntroduction)
      },
      {
        path: 'chlettertypeclosing',
        loadComponent: () => import('./chLetterTypeClosing/chLetterTypeClosing.component').then(m => m.ChLetterTypeClosing)
      }
    ]
  }
];

export const ChLetterTypeRoute = applyUnsavedChangesGuard(routes);
