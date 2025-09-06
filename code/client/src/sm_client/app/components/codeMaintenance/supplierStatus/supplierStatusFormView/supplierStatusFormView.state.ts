// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierStatusFormView} from './supplierStatusFormView.component';

  name: "app.codemaintenance.supplierstatus.supplierstatusformview",
  url: "/supplierstatusformview",
  component: SupplierStatusFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'supplierstatusformview',
//   loadComponent: () => import('./supplierstatusformview.component').then(m => m.SupplierStatusFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/supplierstatusformview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierStatusFormView')])