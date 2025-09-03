// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CharManagementList} from './charManagementList.component';

  name: "app.charmanagement.charmanagementlist";
  url: "/charmanagementlist";
  component: CharManagementList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'charmanagementlist',
//   loadComponent: () => import('./charmanagementlist.component').then(m => m.CharManagementList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/charmanagementlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('charManagementList')]);