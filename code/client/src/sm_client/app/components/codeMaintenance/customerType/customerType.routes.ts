import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Customer Type Screen Routes (Tier 3)
 *
 * Defines routes for the Customer Type screen and its child views.
 * Colocated with the customerType component for better maintainability.
 * Used by Complaint Handling (CH) module.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./customerType.component').then(m => m.CustomerType),
    children: [
      {
        path: '',
        redirectTo: 'customertypequery',
        pathMatch: 'full'
      },
      {
        path: 'customertypequery',
        loadComponent: () => import('./customerTypeQuery/customerTypeQuery.component').then(m => m.CustomerTypeQuery)
      },
      {
        path: 'customertypelist',
        loadComponent: () => import('./customerTypeList/customerTypeList.component').then(m => m.CustomerTypeList)
      },
      {
        path: 'customertypeformview',
        loadComponent: () => import('./customerTypeFormView/customerTypeFormView.component').then(m => m.CustomerTypeFormView)
      }
    ]
  }
];

export const CustomerTypeRoute = applyUnsavedChangesGuard(routes);
