// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RepairOrderWorkOrders } from './repairOrderWorkOrders.component';

  name: "app.codemaintenance.repairorder.repairorderworkorders";
  url: "/repairorderworkorders";
  component: RepairOrderWorkOrders
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'repairorderworkorders',
//   loadComponent: () => import('./repairorderworkorders.component').then(m => m.RepairOrderWorkOrders),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/repairorderworkorders']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('repairOrderWorkOrders')]);