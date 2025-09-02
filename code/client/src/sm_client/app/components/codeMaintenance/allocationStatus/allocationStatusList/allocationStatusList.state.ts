// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AllocationStatusList} from './allocationStatusList.component';

  name: "app.codemaintenance.allocationstatus.allocationstatuslist",
  url: "/allocationstatuslist",
  component: AllocationStatusList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'allocationstatuslist',
//   loadComponent: () => import('./allocationstatuslist.component').then(m => m.AllocationStatusList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/allocationstatuslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('allocationStatusList')]);