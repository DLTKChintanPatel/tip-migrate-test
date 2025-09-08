import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { FailureModeEffectsComponent } from './failureModeEffects.component';

/**
 * Failure Mode Effects Router configuration
 * 
 * Converted from UI-Router states:
 * - app.failuremodeeffects (abstract) -> /failure-mode-effects (container)
 * - app.failuremodeeffects.fmelist -> /failure-mode-effects/list
 * - app.failuremodeeffects.fmeidentification -> /failure-mode-effects/fmeidentification
 * - etc.
 * 
 * Migration Status: Angular 20 Optimized with loadComponent and Component Input Binding
 */
export const routes: Routes = [
  {
    path: '',
    component: FailureModeEffectsComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        loadComponent: () => import('./fmeList/fmeList.component').then(m => m.FmeListComponent)
      },
      {
        path: 'fmeidentification',
        loadComponent: () => import('./fmeIdentification/fmeIdentification.component').then(m => m.FmeIdentificationComponent)
      },
      {
        path: 'fmeprocessing',
        loadComponent: () => import('./fmeProcessing/fmeProcessing.component').then(m => m.FmeProcessingComponent)
      },
      {
        path: 'fmeapprovals',
        loadComponent: () => import('./fmeApprovals/fmeApprovals.component').then(m => m.FmeApprovalsComponent)
      },
      {
        path: 'fmeclosure',
        loadComponent: () => import('./fmeClosure/fmeClosure.component').then(m => m.FmeClosureComponent)
      },
      {
        path: 'fmetaskplan',
        loadComponent: () => import('./fmeTaskPlan/fmeTaskPlan.component').then(m => m.FmeTaskPlanComponent)
      },
      {
        path: 'action-history',
        loadComponent: () => import('./fmeActionHistory/fmeActionHistory.component').then(m => m.FmeActionHistoryComponent)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FailureModeEffectsRoutingModule { }

// Routes are now exported directly for use with provideRouter() in app.config.ts