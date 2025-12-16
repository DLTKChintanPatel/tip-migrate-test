import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * RSK Type Screen Routes (Tier 3)
 *
 * Defines routes for the RSK Type screen and its child views.
 * Colocated with the rskType component for better maintainability.
 *
 * Complex nested route structure:
 * - 5 direct component children (list, activation, comments, integration, voidrevisionreassignment)
 * - 3 nested sections using loadChildren (notifications, relations, uiconfig)
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskType.component').then(m => m.RskTypeComponent),
    children: [
      {
        path: '',
        redirectTo: 'rsktypelist',
        pathMatch: 'full'
      },
      {
        path: 'rsktypelist',
        loadComponent: () => import('./rskTypeList/rskTypeList.component').then(m => m.RskTypeListComponent)
      },
      {
        path: 'rsktypeactivation',
        loadComponent: () => import('./rskTypeActivation/rskTypeActivation.component').then(m => m.RskTypeActivationComponent)
      },
      {
        path: 'rsktypecomments',
        loadComponent: () => import('./rskTypeComments/rskTypeComments.component').then(m => m.RskTypeCommentsComponent)
      },
      {
        path: 'rsktypeintegration',
        loadComponent: () => import('./rskTypeIntegration/rskTypeIntegration.component').then(m => m.RskTypeIntegrationComponent)
      },
      {
        path: 'rsktypevoidrevisionreassignment',
        loadComponent: () => import('./rskTypeVoidRevisionReassignment/rskTypeVoidRevisionReassignment.component').then(m => m.RskTypeVoidRevisionReassignmentComponent)
      },
      {
        path: 'rsktypenotifications',
        loadChildren: () => import('./rskTypeNotifications/rskTypeNotifications.routes').then(m => m.RskTypeNotificationsRoute)
      },
      {
        path: 'rsktyperelations',
        loadChildren: () => import('./rskTypeRelations/rskTypeRelations.routes').then(m => m.RskTypeRelationsRoute)
      },
      {
        path: 'rsktypeuiconfig',
        loadChildren: () => import('./uiConfig/uiConfig.routes').then(m => m.RskUiConfigRoute)
      }
    ]
  }
];

export const RskTypeRoute = applyUnsavedChangesGuard(routes);
