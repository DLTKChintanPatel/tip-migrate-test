// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierTypeFormView} from './supplierTypeFormView.component';

  name: "app.codemaintenance.suppliertype.suppliertypeformview";
  url: "/suppliertypeformview";
  component: SupplierTypeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'suppliertypeformview',
//   loadComponent: () => import('./suppliertypeformview.component').then(m => m.SupplierTypeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/suppliertypeformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierTypeFormView')]);