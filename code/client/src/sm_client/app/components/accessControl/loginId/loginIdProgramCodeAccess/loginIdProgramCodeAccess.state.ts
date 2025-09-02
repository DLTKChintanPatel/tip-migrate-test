// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { LoginIdProgramCodeAccessComponent } from "./loginIdProgramCodeAccess.component";

  name: "app.accesscontrol.loginid.loginidprogramcodeaccess",
  url: "/loginidprogramcodeaccess",
  component: LoginIdProgramCodeAccessComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'loginidprogramcodeaccess',
//   loadComponent: () => import('./loginidprogramcodeaccess.component').then(m => m.LoginIdProgramCodeAccessComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/loginidprogramcodeaccess']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('loginIdProgramCodeAccess')]);