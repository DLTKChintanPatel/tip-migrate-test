// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ConsumableInventoryQuery} from './consumableInventoryQuery.component';

  name: "app.consumableinventory.consumableinventoryquery";
  url: "/consumableinventoryquery";
  component: ConsumableInventoryQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'consumableinventoryquery',
//   loadComponent: () => import('./consumableinventoryquery.component').then(m => m.ConsumableInventoryQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/consumableinventoryquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('consumableInventoryQuery')]);