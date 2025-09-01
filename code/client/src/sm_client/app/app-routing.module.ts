import { Routes } from '@angular/router';
import { AuthGuard, AuthChildGuard } from './services/auth.guard';
import { ModuleAccessGuard } from './services/module-access.guard';

/**
 * Main Angular Router configuration - Angular 20 Optimized
 * Migrated from NgModule to standalone configuration with Component Input Binding
 * 
 * Migration Status: Phase 2 - Angular 20 Optimization
 * Features: withComponentInputBinding(), functional guards, loadComponent for standalone components
 */
export const routes: Routes = [
  // Start with basic route structure
  { 
    path: '', 
    redirectTo: '/app', 
    pathMatch: 'full' 
  },
  
  // Error route at root level (optimized for standalone component)
  {
    path: 'error',
    loadComponent: () => import('./components/error/error.component').then(m => m.ErrorComponent)
  },
  
  // Main app route will be the container for all feature routes (optimized for standalone component)
  {
    path: 'app',
    loadComponent: () => import('./app-shell/app-shell.component').then(m => m.AppShellComponent),
    canActivate: [AuthGuard],
    canActivateChild: [AuthChildGuard, ModuleAccessGuard],
    children: [
      // Feature routes will be added here as modules are migrated
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'nonconformance',
        loadChildren: () => import('./components/nonconformance/nonconformance-routing.module').then(m => m.NonconformanceRoutingModule)
      },
      {
        path: 'nonconformance/:ncNumber',
        loadChildren: () => import('./components/nonconformance/nonconformance-routing.module').then(m => m.NonconformanceRoutingModule)
      },
      {
        path: 'corrective-action', 
        loadChildren: () => import('./components/correctiveAction/correctiveAction-routing.module').then(m => m.CorrectiveActionRoutingModule)
      },
      {
        path: 'corrective-action/:caNumber',
        loadChildren: () => import('./components/correctiveAction/correctiveAction-routing.module').then(m => m.CorrectiveActionRoutingModule)
      },
      {
        path: 'complaint-handling',
        loadChildren: () => import('./components/complaintHandling/complaintHandling-routing.module').then(m => m.ComplaintHandlingRoutingModule)
      },
      {
        path: 'document-management',
        loadChildren: () => import('./components/documentManagement/documentManagement-routing.module').then(m => m.DocumentManagementRoutingModule)
      },
      {
        path: 'master-data',
        loadChildren: () => import('./components/masterData/masterData-routing.module').then(m => m.MasterDataRoutingModule)
      },
      {
        path: 'traceable-configuration',
        loadChildren: () => import('./components/traceableConfiguration/traceableConfiguration-routing.module').then(m => m.TraceableConfigurationRoutingModule)
      },
      {
        path: 'work-instruction',
        loadChildren: () => import('./components/workInstruction/workInstruction-routing.module').then(m => m.WorkInstructionRoutingModule)
      },
      {
        path: 'ca-void',
        loadChildren: () => import('./components/caVoid/caVoid-routing.module').then(m => m.CaVoidRoutingModule)
      },
      {
        path: 'nc-void',
        loadChildren: () => import('./components/ncVoid/ncVoid-routing.module').then(m => m.NcVoidRoutingModule)
      }
    ]
  },
  
  // Fallback route for unmigrated UI-Router routes
  // This will be removed once migration is complete
  {
    path: '**',
    redirectTo: '/app'
  }
];

// Angular 20 Configuration moved to app.config.ts with provideRouter()
// This module is now a routes export for the standalone application configuration