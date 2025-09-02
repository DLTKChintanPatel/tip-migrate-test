// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { LoginIdProjectAccessComponent } from "./loginIdProjectAccess.component";

  name: "app.accesscontrol.loginid.loginidprojectaccess",
  url: "/loginidprojectaccess",
  component: LoginIdProjectAccessComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'loginidprojectaccess',
//   loadComponent: () => import('./loginidprojectaccess.component').then(m => m.LoginIdProjectAccessComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/loginidprojectaccess']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('loginIdProjectAccess')]);