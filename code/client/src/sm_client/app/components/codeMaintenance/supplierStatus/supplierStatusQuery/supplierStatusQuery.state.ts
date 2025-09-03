// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierStatusQuery} from './supplierStatusQuery.component';

  name: "app.codemaintenance.supplierstatus.supplierstatusquery";
  url: "/supplierstatusquery";
  component: SupplierStatusQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'supplierstatusquery',
//   loadComponent: () => import('./supplierstatusquery.component').then(m => m.SupplierStatusQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/supplierstatusquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierStatusQuery')])