import { Routes } from '@angular/router';

export const BusinessUnitSetupRoute: Routes = [
  {
    path: 'businessunitsetup',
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
        loadChildren: () => import('./businessUnitCronSchedular/businessUnitCronSchedular.route').then(m => m.businessUnitCronSchedularRoute)
      },
      // Business Unit Interface Module
      {
        path: 'businessunitinterface',
        loadChildren: () => import('./businessUnitInterface/businessUnitInterface.route').then(m => m.businessUnitInterfaceRoute)
      }
    ]
  }
];
