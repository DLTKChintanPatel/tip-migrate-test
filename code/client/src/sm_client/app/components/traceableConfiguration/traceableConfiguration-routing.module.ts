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
      },
      {
        path: 'detail',
      },
      {
        path: 'manage-indenture',
      },
      {
        path: 'session-variables',
      },
      {
        path: 'mass-data-entry',
      },
      {
        path: 'device-approval',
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