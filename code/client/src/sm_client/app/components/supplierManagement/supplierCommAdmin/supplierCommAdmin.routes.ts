import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./supplierCommAdmin.component').then(m => m.SupplierCommAdmin),
    children: [
      {
        path: '',
        redirectTo: 'letterlist',
        pathMatch: 'full'
      },
      {
        path: 'letterlist',
        loadComponent: () => import('./letterList/letterList.component').then(m => m.LetterList)
      },
      {
        path: 'header',
        loadComponent: () => import('./header/header.component').then(m => m.Header)
      },
      {
        path: 'introduction',
        loadComponent: () => import('./introduction/introduction.component').then(m => m.Introduction)
      },
      {
        path: 'bodytext',
        loadComponent: () => import('./bodytext/bodytext.component').then(m => m.Bodytext)
      },
      {
        path: 'chart',
        loadComponent: () => import('./chart/chart.component').then(m => m.Chart)
      },
      {
        path: 'closing',
        loadComponent: () => import('./closing/closing.component').then(m => m.Closing)
      }
    ]
  }
];

export const SupplierCommAdminRoute = applyUnsavedChangesGuard(routes);
