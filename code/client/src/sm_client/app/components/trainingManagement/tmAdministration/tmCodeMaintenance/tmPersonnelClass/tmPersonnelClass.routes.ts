import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * TM Personnel Class Routes (Tier 4)
 *
 * Defines routes for the TM Personnel Class screen and its child views.
 * Colocated with the tmPersonnelClass component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmPersonnelClass.component').then(m => m.TmPersonnelClassComponent),
    children: [
      {
        path: '',
        redirectTo: 'tmpersonnelclassquery',
        pathMatch: 'full'
      },
      {
        path: 'tmpersonnelclassquery',
        loadComponent: () => import('./tmPersonnelClassQuery/tmPersonnelClassQuery.component').then(m => m.TmPersonnelClassQuery)
      },
      {
        path: 'tmpersonnelclasslist',
        loadComponent: () => import('./tmPersonnelClassList/tmPersonnelClassList.component').then(m => m.TmPersonnelClassList)
      },
      {
        path: 'tmpersonnelclassformview',
        loadComponent: () => import('./tmPersonnelClassFormView/tmPersonnelClassFormView.component').then(m => m.TmPersonnelClassFormView)
      }
    ]
  }
];

export const TmPersonnelClassRoutes = applyUnsavedChangesGuard(routes);
