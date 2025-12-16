import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Manufacturer Site Screen Routes (Tier 3)
 *
 * Defines routes for the Manufacturer Site screen and its child views.
 * Colocated with the manufacturerSite component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./manufacturerSite.component').then(m => m.ManufacturerSite),
    children: [
      {
        path: '',
        redirectTo: 'manufacturersitequery',
        pathMatch: 'full'
      },
      {
        path: 'manufacturersitequery',
        loadComponent: () => import('./manufacturerSiteQuery/manufacturerSiteQuery.component').then(m => m.ManufacturerSiteQuery)
      },
      {
        path: 'manufacturersitelist',
        loadComponent: () => import('./manufacturerSiteList/manufacturerSiteList.component').then(m => m.ManufacturerSiteList)
      },
      {
        path: 'manufacturersiteformview',
        loadComponent: () => import('./manufacturerSiteFormView/manufacturerSiteFormView.component').then(m => m.ManufacturerSiteFormView)
      }
    ]
  }
];

export const ManufacturerSiteRoute = applyUnsavedChangesGuard(routes);
