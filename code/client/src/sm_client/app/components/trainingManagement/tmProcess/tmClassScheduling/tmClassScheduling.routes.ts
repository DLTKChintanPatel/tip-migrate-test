import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * TM Class Scheduling Screen Routes (Tier 3)
 *
 * Defines routes for the TM Class Scheduling screen and its child views.
 * Colocated with the tmClassScheduling component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmClassScheduling.component').then(m => m.TmClassSchedulingComponent),
    children: [
      {
        path: '',
        redirectTo: 'classschedulinglist',
        pathMatch: 'full'
      },
      {
        path: 'classschedulinglist',
        loadComponent: () => import('./classSchedulingList/classSchedulingList.component').then(m => m.ClassSchedulingListComponent)
      },
      {
        path: 'tmclass',
        loadComponent: () => import('./tmClass/tmClass.component').then(m => m.TmClassComponent)
      },
      {
        path: 'tmscheduling',
        loadComponent: () => import('./tmScheduling/tmScheduling.component').then(m => m.TmSchedulingComponent)
      }
    ]
  }
];

export const TmClassSchedulingRoutes = applyUnsavedChangesGuard(routes);
