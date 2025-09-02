// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { LoginIdDetailsComponent } from "./loginIdDetails.component";

  name: "app.accesscontrol.loginid.loginiddetails",
  url: "/loginiddetails",
  component: LoginIdDetailsComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'loginiddetails',
//   loadComponent: () => import('./loginiddetails.component').then(m => m.LoginIdDetailsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/loginiddetails']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('loginIdDetails')]);