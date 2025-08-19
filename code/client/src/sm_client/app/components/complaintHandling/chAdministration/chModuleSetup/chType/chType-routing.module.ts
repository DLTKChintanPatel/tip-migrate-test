import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ChTypeComponent } from './chType.component';

/**
 * CH Type Router configuration - Complex module with many sub-routes
 * 
 * Converted from UI-Router states (26 routes total):
 * - Type Management (container)
 * - Activation
 * - Type List
 * - Integration  
 * - Defaults
 * - Type Comments
 * - Type Relations (9 sub-routes)
 * - Type Popup
 * - Void Revision Reassignment
 * - Escalation
 * - Type UI Config (6 sub-routes)
 * - Code Usage (3 sub-routes)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ChTypeComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'activation',
        loadChildren: () => import('./chActivation/chActivation.module').then(m => m.ChActivationModule)
      },
      {
        path: 'list',
        loadChildren: () => import('./chTypeList/chTypeList.module').then(m => m.ChTypeListModule)
      },
      {
        path: 'integration',
        loadChildren: () => import('./chIntegration/chIntegration.module').then(m => m.ChIntegrationModule)
      },
      {
        path: 'defaults',
        loadChildren: () => import('./chDefaults/chDefaults.module').then(m => m.ChDefaultsModule)
      },
      {
        path: 'comments',
        loadChildren: () => import('./chTypeComments/chTypeComments.module').then(m => m.ChTypeCommentsModule)
      },
      {
        path: 'relations',
        loadChildren: () => import('./chTypeRelations/chTypeRelations-routing.module').then(m => m.ChTypeRelationsRoutingModule)
      },
      {
        path: 'popup',
        loadChildren: () => import('./chTypePopup/chTypePopup.module').then(m => m.ChTypePopupModule)
      },
      {
        path: 'void-revision-reassignment',
        loadChildren: () => import('./chVoidRevisionReassignment/chVoidRevisionReassignment.module').then(m => m.ChVoidRevisionReassignmentModule)
      },
      {
        path: 'escalation',
        loadChildren: () => import('./chEscalation/chEscalation.module').then(m => m.ChEscalationModule)
      },
      {
        path: 'ui-config',
        loadChildren: () => import('./chTypeUiConfig/chTypeUiConfig-routing.module').then(m => m.ChTypeUiConfigRoutingModule)
      },
      {
        path: 'code-usage',
        loadChildren: () => import('./chCodeUsage/chCodeUsage-routing.module').then(m => m.ChCodeUsageRoutingModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChTypeRoutingModule {
  
  constructor() {
    // console.log('ChType Angular Router configured - 26 routes migrated from UI-Router across 12 sub-modules');
  }
}