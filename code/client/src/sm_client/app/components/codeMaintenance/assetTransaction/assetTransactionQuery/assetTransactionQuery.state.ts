// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AssetTransactionQueryComponent } from "./assetTransactionQuery.component";

  name: "app.assettransaction.assettransactionquery",
  url: "/assettransaction/assettransactionquery",
  component: AssetTransactionQueryComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assettransaction/assettransactionquery',
//   loadComponent: () => import('./assettransactionquery.component').then(m => m.AssetTransactionQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assettransaction/assettransactionquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetTransactionQuery')])