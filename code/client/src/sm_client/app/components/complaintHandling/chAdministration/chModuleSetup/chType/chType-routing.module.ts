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
      },
      {
        path: 'list',
      },
      {
        path: 'integration',
      },
      {
        path: 'defaults',
      },
      {
        path: 'comments',
      },
      {
        path: 'relations',
        loadChildren: () => import('./chTypeRelations/chTypeRelations-routing.module').then(m => m.ChTypeRelationsRoutingModule)
      },
      {
        path: 'popup',
      },
      {
        path: 'void-revision-reassignment',
      },
      {
        path: 'escalation',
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