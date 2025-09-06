import { ConsumableTransaction } from './consumableTransaction.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ConsumableTransaction} from './consumableTransaction.component';

  name: "app.consumabletransaction",
  url: "/consumabletransaction",
  component: ConsumableTransaction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'consumabletransaction',
//   loadComponent: () => import('./consumableTransaction.component').then(m => m.ConsumableTransaction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/consumabletransaction'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ConsumableTransaction')])