// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AssetTransactionComponent } from "./assetTransaction.component";

  name: "app.assettransaction",
  url: "/assettransaction",
  component: AssetTransactionComponent,
  params: {
    "accessType": null
  }
},

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assettransaction',
//   loadComponent: () => import('./assettransaction.component').then(m => m.AssetTransactionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assettransaction'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetTransaction')])