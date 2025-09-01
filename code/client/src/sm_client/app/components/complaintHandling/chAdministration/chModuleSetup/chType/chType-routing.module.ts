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
        loadComponent: () => import('./chActivation/chActivation.component').then(m => m.ChActivationComponent)
      },
      {
        path: 'list',
        loadComponent: () => import('./chTypeList/chTypeList.component').then(m => m.ChTypeListComponent)
      },
      {
        path: 'integration',
        loadComponent: () => import('./chIntegration/chIntegration.component').then(m => m.ChIntegrationComponent)
      },
      {
        path: 'defaults',
        loadComponent: () => import('./chDefaults/chDefaults.component').then(m => m.ChDefaultsComponent)
      },
      {
        path: 'comments',
        loadComponent: () => import('./chTypeComments/chTypeComments.component').then(m => m.ChTypeCommentsComponent)
      },
      {
        path: 'relations',
        loadChildren: () => import('./chTypeRelations/chTypeRelations-routing.module').then(m => m.ChTypeRelationsRoutingModule)
      },
      {
        path: 'popup',
        loadComponent: () => import('./chTypePopup/chTypePopup.component').then(m => m.ChTypePopupComponent)
      },
      {
        path: 'void-revision-reassignment',
        loadComponent: () => import('./chVoidRevisionReassignment/chVoidRevisionReassignment.component').then(m => m.ChVoidRevisionReassignmentComponent)
      },
      {
        path: 'escalation',
        loadComponent: () => import('./chEscalation/chEscalation.component').then(m => m.ChEscalationComponent)
      },
      {
        path: 'ui-config',
        loadChildren: () => import('./chTypeUiConfig/chTypeUiConfig-routing.module').then(m => m.ChTypeUiConfigRoutingModule)
      },
      {
        path: 'code-usage',
        loadChildren: () => import('./chCodeUsage/chCodeUsage-routing.module').then(m => m.ChCodeUsageRoutingModule)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class ChTypeRoutingModule {
  
  constructor() {
    // console.log('ChType Angular Router configured - 26 routes migrated from UI-Router across 12 sub-modules');
  }
}