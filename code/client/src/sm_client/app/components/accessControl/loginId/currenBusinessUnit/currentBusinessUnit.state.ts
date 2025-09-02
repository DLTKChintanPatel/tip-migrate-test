// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { CurrentBusinessUnitComponent } from "./currentBusinessUnit.component";

  name: "app.accesscontrol.loginid.currentbusinessunit",
  url: "/currentbusinessunit",
  component: CurrentBusinessUnitComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'currentbusinessunit',
//   loadComponent: () => import('./currentbusinessunit.component').then(m => m.CurrentBusinessUnitComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/currentbusinessunit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('currentBusinessUnit')]);