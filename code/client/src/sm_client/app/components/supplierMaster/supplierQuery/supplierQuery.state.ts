// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SupplierQueryComponent } from "./supplierQuery.component";

    name: "app.suppliermaster.supplierquery";
    url: "/supplierquery";
    component: SupplierQueryComponent,
    params: {
      "data": null
    }
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'supplierquery',
//   loadComponent: () => import('./supplierquery.component').then(m => m.SupplierQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/supplierquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierQuery')]);