import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Business Unit Setup Screen Routes (Tier 3)
 *
 * Defines routes for the Business Unit Setup screen and its child views.
 * Colocated with the businessUnitSetup component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./businessUnitSetup.component').then(m => m.BusinessUnitSetupComponent),
    children: [
      {
        path: '',
        redirectTo: 'businessunitlist',
        pathMatch: 'full'
      },
      {
        path: 'businessunitlist',
        loadComponent: () => import('./businessUnitList/businessUnitList.component').then(m => m.BusinessUnitListComponent)
      },
      {
        path: 'businessunitactivation',
        loadComponent: () => import('./businessUnitActivation/businessUnitActivation.component').then(m => m.BusinessUnitActivationComponent)
      },
      {
        path: 'businessunitsetupdetails',
        loadComponent: () => import('./businessUnitSetupDetails/businessUnitSetupDetails.component').then(m => m.BusinessUnitSetupDetailsComponent)
      },
      {
        path: 'businessunitintegration',
        loadComponent: () => import('./businessUnitIntegration/businessUnitIntegration.component').then(m => m.BusinessUnitIntegrationComponent)
      },
      // Business Unit Cron Scheduler
      {
        path: 'businessunitcronscheduler',
        loadChildren: () => import('./businessUnitCronSchedular/businessUnitCronSchedular.routes').then(m => m.BusinessUnitCronSchedularRoute)
      },
      // Business Unit Interface Module
      {
        path: 'businessunitinterface',
        loadChildren: () => import('./businessUnitInterface/businessUnitInterface.routes').then(m => m.businessUnitInterfaceRoute)
      }
    ]
  }
];

export const BusinessUnitSetupRoute = applyUnsavedChangesGuard(routes);
