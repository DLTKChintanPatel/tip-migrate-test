// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
'use strict';
import { TransferComponent } from "./transfer.component";

  name: "app.transfer",
  url: "/transfer",
  component: TransferComponent,
  params: {
    "state":  null,
    "module":   null,
    "query":   null,
    "casn":   null,
    "chsn":   null,
    "amsn":   null,
    "apqsn":   null,
    "ncsn":   null,
    "dmsn":   null,
    "rsksn":  null,
    "cmsn":   null,
    "businessUnit": null,
    "workFlowChangedFromFavorite": null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//  , path: 'transfer',
//   loadComponent: () => import('./transfer.component').then(m => m.TransferComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/transfer'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.convertStateToRoute('transfer')])