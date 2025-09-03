// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierStatus} from './supplierStatus.component';

  name: "app.codemaintenance.supplierstatus",
  url: "/supplierstatus",
  component: SupplierStatus;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'supplierstatus',
//   loadComponent: () => import('./supplierstatus.component').then(m => m.SupplierStatus),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/supplierstatus'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierStatus')])