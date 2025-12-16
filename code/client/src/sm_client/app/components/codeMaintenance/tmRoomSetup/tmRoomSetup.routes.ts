import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Room Setup Routes
 *
 * Defines routes for the TM Room Setup screen and its child views.
 * Colocated with the tmRoomSetup component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmRoomSetup.component').then(m => m.TmRoomSetup),
    children: [
      {
        path: '',
        redirectTo: 'tmroomsetupquery',
        pathMatch: 'full'
      },
      {
        path: 'tmroomsetupquery',
        loadComponent: () => import('./tmRoomSetupQuery/tmRoomSetupQuery.component').then(m => m.TmRoomSetupQuery)
      },
      {
        path: 'tmroomsetuplist',
        loadComponent: () => import('./tmRoomSetupList/tmRoomSetupList.component').then(m => m.TmRoomSetupList)
      },
      {
        path: 'tmroomsetupformview',
        loadComponent: () => import('./tmRoomSetupFormView/tmRoomSetupFormView.component').then(m => m.TmRoomSetupFormView)
      }
    ]
  }
];

export const TmRoomSetupRoutes = applyUnsavedChangesGuard(routes);
