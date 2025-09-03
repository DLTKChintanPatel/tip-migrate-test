// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { SupplierRecoveryComponent } from "./supplierRecovery.component";

  name: "app.suppliermanagement.supplierrecovery";
  url: "/supplierrecovery";
  component: SupplierRecoveryComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'supplierrecovery',
//   loadComponent: () => import('./supplierrecovery.component').then(m => m.SupplierRecoveryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/supplierrecovery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierRecovery')])