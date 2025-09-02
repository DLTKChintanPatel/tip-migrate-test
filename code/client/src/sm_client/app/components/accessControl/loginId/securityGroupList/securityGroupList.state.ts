// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { SecurityGroupListComponent } from "./securityGroupList.component";

  name: "app.accesscontrol.loginid.loginidsecuritygrouplist",
  url: "/loginidsecuritygrouplist",
  component: SecurityGroupListComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'loginidsecuritygrouplist',
//   loadComponent: () => import('./securitygrouplist.component').then(m => m.SecurityGroupListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/loginidsecuritygrouplist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('securityGroupList')]);