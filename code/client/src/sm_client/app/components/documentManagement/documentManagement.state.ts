// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { DocumentManagement } from "./documentManagement.component";

  name: "app.documentmanagement",
  url: "/documentmanagement",
  component: DocumentManagement,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'documentmanagement',
//   loadComponent: () => import('./documentmanagement.component').then(m => m.DocumentManagement),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/documentmanagement'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('documentManagement')])