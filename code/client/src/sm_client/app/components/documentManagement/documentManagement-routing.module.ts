import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DocumentManagement } from './documentManagement.component';

/**
 * Document Management Router configuration
 * 
 * Converted from UI-Router states:
 * - app.documentmanagement (abstract) -> /document-management (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - DmProcess (main document processing)
 * 
 * Migration Status: Phase 1 - Complete
 */
export const routes: Routes = [
  {
    path: '',
    component: DocumentManagement,
    children: [
      {
        path: '',
        redirectTo: 'process',
        pathMatch: 'full'
      },
      {
        path: 'process',
        loadComponent: () => import('./dmProcess/dmProcess.component').then(m => m.DmProcessComponent)
      },
      {
        path: 'session-variables',
        loadComponent: () => import('./sessionVariables/sessionVariables.component').then(m => m.SessionVariables)
      },
      {
        path: 'notification-template',
        loadComponent: () => import('./dmNotificationTemplate/dmNotificationTemplate.component').then(m => m.DmNotificationTemplate)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DocumentManagementRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts