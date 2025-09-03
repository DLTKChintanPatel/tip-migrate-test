// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierTypeQuery} from './supplierTypeQuery.component';

  name: "app.codemaintenance.suppliertype.suppliertypequery",
  url: "/suppliertypequery",
  component: SupplierTypeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'suppliertypequery',
//   loadComponent: () => import('./suppliertypequery.component').then(m => m.SupplierTypeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/suppliertypequery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierTypeQuery')]);