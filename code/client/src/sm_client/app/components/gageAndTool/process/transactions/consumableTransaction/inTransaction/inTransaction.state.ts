import { InTransaction } from './inTransaction.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {InTransaction} from './inTransaction.component';

  name: "app.consumabletransaction.intransaction",
  url: "/intransaction",
  component: InTransaction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'intransaction',
//   loadComponent: () => import('./inTransaction.component').then(m => m.InTransaction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/intransaction'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('InTransaction')])