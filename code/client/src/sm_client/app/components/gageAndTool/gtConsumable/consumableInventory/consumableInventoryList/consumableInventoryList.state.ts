import { ConsumableInventoryList } from './consumableInventoryList.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ConsumableInventoryList} from './consumableInventoryList.component';

  name: "app.consumableinventory.consumableinventorylist",
  url: "/consumableinventorylist",
  component: ConsumableInventoryList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'consumableinventorylist',
//   loadComponent: () => import('./consumableInventoryList.component').then(m => m.ConsumableInventoryList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/consumableinventorylist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('consumableInventoryList')])