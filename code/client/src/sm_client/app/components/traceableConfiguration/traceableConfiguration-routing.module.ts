import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TraceableConfiguration } from './traceableConfiguration.component';

/**
 * Traceable Configuration Router configuration
 * 
 * Converted from UI-Router states:
 * - app.traceableconfiguration (abstract) -> /traceable-configuration (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - TcManageIndenture
 * 
 * Migration Status: Phase 1 - Complete
 */
export const routes: Routes = [
  {
    path: '',
    component: TraceableConfiguration,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        loadComponent: () => import('./tcList/tcList.component').then(m => m.TcList)
      },
      {
        path: 'detail',
        loadComponent: () => import('./tcDetail/tcDetail.component').then(m => m.TcDetail)
      },
      {
        path: 'manage-indenture',
        loadComponent: () => import('./tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent),
        children: [
          {
            path: '',
            redirectTo: 'config',
            pathMatch: 'full'
          },
          {
            path: 'config',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.component').then(m => m.TcManageIndentureConfigComponent),
            data: { 
              title: 'TC Manage Indenture Config',
              breadcrumb: 'Manage Indenture Config'
            }
          }
        ]
      },
      {
        path: 'session-variables',
        loadComponent: () => import('./tcSessionVariables/tcSessionVariables.component').then(m => m.TcSessionVariables)
      },
      {
        path: 'mass-data-entry',
        loadComponent: () => import('./tcMassDataEntry/tcMassDataEntry.component').then(m => m.TcMassDataEntry)
      },
      {
        path: 'device-approval',
        loadComponent: () => import('./deviceApproval/deviceApproval.component').then(m => m.DeviceApproval)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TraceableConfigurationRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts