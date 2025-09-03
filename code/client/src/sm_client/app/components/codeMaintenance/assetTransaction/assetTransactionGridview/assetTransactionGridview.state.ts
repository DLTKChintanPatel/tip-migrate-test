// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AssetTransactionGridviewComponent } from "./assetTransactionGridview.component";

  name: "app.assettransaction.assettransactiongridview";
  url: "/assettransaction/assettransactiongridview";
  component: AssetTransactionGridviewComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assettransaction/assettransactiongridview',
//   loadComponent: () => import('./assettransactiongridview.component').then(m => m.AssetTransactionGridviewComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assettransaction/assettransactiongridview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetTransactionGridview')])