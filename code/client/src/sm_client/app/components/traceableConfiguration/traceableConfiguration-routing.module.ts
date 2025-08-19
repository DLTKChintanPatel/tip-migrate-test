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
        loadChildren: () => import('./tcList/tcList.module').then(m => m.TcListModule)
      },
      {
        path: 'detail',
        loadChildren: () => import('./tcDetail/tcDetail.module').then(m => m.TcDetailModule)
      },
      {
        path: 'manage-indenture',
        loadChildren: () => import('./tcManageIndenture/tcManageIndenture.module').then(m => m.TcManageIndentureModule)
      },
      {
        path: 'session-variables',
        loadChildren: () => import('./tcSessionVariables/tcSessionVariables.module').then(m => m.TcSessionVariablesModule)
      },
      {
        path: 'mass-data-entry',
        loadChildren: () => import('./tcMassDataEntry/tcMassDataEntry.module').then(m => m.TcMassDataEntryModule)
      },
      {
        path: 'device-approval',
        loadChildren: () => import('./deviceApproval/deviceApproval.module').then(m => m.DeviceApprovalModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TraceableConfigurationRoutingModule {
  
  constructor() {
    // console.log('TraceableConfiguration Angular Router configured - 6 main routes migrated from UI-Router');
  }
}