import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Industrial Security Classification Screen Routes (Tier 3)
 *
 * Defines routes for the Industrial Security Classification screen and its child views.
 * Colocated with the industrialSecurityClassification component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./industrialSecurityClassification.component').then(m => m.IndustrialSecurityClassification),
    children: [
      {
        path: '',
        redirectTo: 'industrialsecurityclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'industrialsecurityclassificationquery',
        loadComponent: () => import('./industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.component').then(m => m.IndustrialSecurityClassificationQuery)
      },
      {
        path: 'industrialsecurityclassificationlist',
        loadComponent: () => import('./industrialSecurityClassificationList/industrialSecurityClassificationList.component').then(m => m.IndustrialSecurityClassificationList)
      },
      {
        path: 'industrialsecurityclassificationformview',
        loadComponent: () => import('./industrialSecurityClassificationFormView/industrialSecurityClassificationFormView.component').then(m => m.IndustrialSecurityClassificationFormView)
      }
    ]
  }
];

export const IndustrialSecurityClassificationRoute = applyUnsavedChangesGuard(routes);
