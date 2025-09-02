// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RepairOrderList} from './repairOrderList.component';

  name: "app.codemaintenance.repairorder.repairorderlist",
  url: "/repairorderlist",
  component: RepairOrderList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'repairorderlist',
//   loadComponent: () => import('./repairorderlist.component').then(m => m.RepairOrderList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/repairorderlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('repairOrderList')]);