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
 * - SessionVariables  
 * - DmNotificationTemplate
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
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
        loadComponent: () => import('./sessionVariables/sessionVariables.component').then(m => m.SessionVariablesComponent)
      },
      {
        path: 'notification-template',
        loadComponent: () => import('./dmNotificationTemplate/dmNotificationTemplate.component').then(m => m.DmNotificationTemplateComponent)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class DocumentManagementRoutingModule {
  
  constructor() {
    // console.log('DocumentManagement Angular Router configured - 3 main routes migrated from UI-Router');
  }
}