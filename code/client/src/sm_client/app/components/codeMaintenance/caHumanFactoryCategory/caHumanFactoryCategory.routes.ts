import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * CA Human Factory Category Routes
 *
 * Routing for Corrective Action human factor category management including:
 * - Category query and search
 * - Category listing
 * - Category form view for create/edit
 *
 * Route structure:
 * - Query: Category search and query interface (default)
 * - List: Category listing view
 * - Form View: Category creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caHumanFactoryCategory.component').then(m => m.CaHumanFactoryCategory),
    children: [
      {
        path: '',
        redirectTo: 'cahumanfactorycategoryquery',
        pathMatch: 'full'
      },
      {
        path: 'cahumanfactorycategoryquery',
        loadComponent: () => import('./caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.component').then(m => m.CaHumanFactoryCategoryQuery)
      },
      {
        path: 'cahumanfactorycategorylist',
        loadComponent: () => import('./caHumanFactoryCategoryList/caHumanFactoryCategoryList.component').then(m => m.CaHumanFactoryCategoryList)
      },
      {
        path: 'cahumanfactorycategoryformview',
        loadComponent: () => import('./caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.component').then(m => m.CaHumanFactoryCategoryFormView)
      }
    ]
  }
];

export const CaHumanFactoryCategoryRoute = applyUnsavedChangesGuard(routes);
