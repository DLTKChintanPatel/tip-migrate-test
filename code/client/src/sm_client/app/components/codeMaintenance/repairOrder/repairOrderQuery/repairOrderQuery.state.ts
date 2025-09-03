// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RepairOrderQuery} from './repairOrderQuery.component';

  name: "app.codemaintenance.repairorder.repairorderquery";
  url: "/repairorderquery";
  component: RepairOrderQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'repairorderquery',
//   loadComponent: () => import('./repairorderquery.component').then(m => m.RepairOrderQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/repairorderquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('repairOrderQuery')]);