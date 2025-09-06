// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { SessionVariables } from "./sessionVariables.component";

  name: "app.documentmanagement.sessionvariables",
  url: "/sessionvariables",
  component: SessionVariables,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sessionvariables',
//   loadComponent: () => import('./sessionvariables.component').then(m => m.SessionVariables),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sessionvariables'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sessionVariables')])