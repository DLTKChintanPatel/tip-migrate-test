// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SecurityGroupList} from './securityGroupList.component';

  name: "app.accesscontrol.menuitemaccess.securitygrouplist",
  url: "/securitygrouplist",
  component: SecurityGroupList,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'securitygrouplist',
//   loadComponent: () => import('./securitygrouplist.component').then(m => m.SecurityGroupList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/securitygrouplist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('securityGroupList')]);