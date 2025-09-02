// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ConsumableInventory} from './consumableInventory.component';

  name: "app.consumableinventory",
  url: "/consumableinventory",
  component: ConsumableInventory,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'consumableinventory',
//   loadComponent: () => import('./consumableinventory.component').then(m => m.ConsumableInventory),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/consumableinventory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('consumableInventory')]);