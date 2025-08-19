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
        loadChildren: () => import('./dmProcess/dmProcess.module').then(m => m.DmProcessModule)
      },
      {
        path: 'session-variables',
        loadChildren: () => import('./sessionVariables/sessionVariables.module').then(m => m.SessionVariablesModule)
      },
      {
        path: 'notification-template',
        loadChildren: () => import('./dmNotificationTemplate/dmNotificationTemplate.module').then(m => m.DmNotificationTemplateModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DocumentManagementRoutingModule {
  
  constructor() {
    // console.log('DocumentManagement Angular Router configured - 3 main routes migrated from UI-Router');
  }
}