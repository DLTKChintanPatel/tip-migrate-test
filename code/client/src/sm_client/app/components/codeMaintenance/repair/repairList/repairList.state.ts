// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RepairList} from './repairList.component';

  name: "app.codemaintenance.repair.repairlist",
  url: "/repairlist",
  component: RepairList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'repairlist',
//   loadComponent: () => import('./repairlist.component').then(m => m.RepairList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/repairlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('repairList')])