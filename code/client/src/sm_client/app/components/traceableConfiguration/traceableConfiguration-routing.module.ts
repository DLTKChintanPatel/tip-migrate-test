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
 * - TcList
 * - TcDetail
 * - TcManageIndenture
 * - TcSessionVariables
 * - TcMassDataEntry
 * - DeviceApproval
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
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
        loadComponent: () => import('./tcList/tcList.component').then(m => m.TcListComponent)
      },
      {
        path: 'detail',
        loadComponent: () => import('./tcDetail/tcDetail.component').then(m => m.TcDetailComponent)
      },
      {
        path: 'manage-indenture',
        loadComponent: () => import('./tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent)
      },
      {
        path: 'session-variables',
        loadComponent: () => import('./tcSessionVariables/tcSessionVariables.component').then(m => m.TcSessionVariablesComponent)
      },
      {
        path: 'mass-data-entry',
        loadComponent: () => import('./tcMassDataEntry/tcMassDataEntry.component').then(m => m.TcMassDataEntryComponent)
      },
      {
        path: 'device-approval',
        loadComponent: () => import('./deviceApproval/deviceApproval.component').then(m => m.DeviceApprovalComponent)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class TraceableConfigurationRoutingModule {
  
  constructor() {
    // console.log('TraceableConfiguration Angular Router configured - 6 main routes migrated from UI-Router');
  }
}