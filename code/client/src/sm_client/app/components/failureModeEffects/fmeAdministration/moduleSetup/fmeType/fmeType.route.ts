import { Routes } from '@angular/router';

/**
 * FME Type Screen Routes (Tier 3)
 *
 * Defines routes for the FME Type screen and its child views.
 * Colocated with the fmeType component for better maintainability.
 */
export const FmeTypeRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeType.component').then(m => m.FmeTypeComponent),
    children: [
      {
        path: '',
        redirectTo: 'fmetypelist',
        pathMatch: 'full'
      },
      {
        path: 'fmetypelist',
        loadComponent: () => import('./fmeTypeList/fmeTypeList.component').then(m => m.FmeTypeListComponent)
      },
      {
        path: 'fmetypeactivation',
        loadComponent: () => import('./fmeTypeActivation/fmeTypeActivation.component').then(m => m.FmeTypeActivationComponent)
      },
      {
        path: 'fmetypecomments',
        loadComponent: () => import('./fmeTypeComments/fmeTypeComments.component').then(m => m.FmeTypeCommentsComponent)
      },
      {
        path: 'fmetypeintegration',
        loadComponent: () => import('./fmeTypeIntegration/fmeTypeIntegration.component').then(m => m.FmeTypeIntegrationComponent)
      },
      {
        path: 'fmetypenotifications',
        loadChildren: () => import('./fmeTypeNotifications/fmeTypeNotifications.route').then(m => m.FmeTypeNotificationsRoutes)
      },
      {
        path: 'fmetyperelations',
        loadChildren: () => import('./fmeTypeRelations/fmeTypeRelations.route').then(m => m.FmeTypeRelationsRoutes)
      },
      {
        path: 'fmetypeuiconfig',
        loadChildren: () => import('./fmeTypeUiConfig/fmeTypeUiConfig.route').then(m => m.FmeTypeUiConfigRoutes)
      },
      {
        path: 'fmetypevalidation',
        loadComponent: () => import('./fmeTypeValidation/fmeTypeValidation.component').then(m => m.FmeTypeValidationComponent)
      },
      {
        path: 'fmetypevoidrevisionreassignment',
        loadComponent: () => import('./fmeTypeVoidRevisionReassignment/fmeTypeVoidRevisionReassignment.component').then(m => m.FmeTypeVoidRevisionReassignmentComponent)
      }
    ]
  }
];
