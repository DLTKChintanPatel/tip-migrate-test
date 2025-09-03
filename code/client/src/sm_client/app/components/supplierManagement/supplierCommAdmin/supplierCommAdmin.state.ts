// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierCommAdmin} from './supplierCommAdmin.component';

    name: "app.suppliermanagement.suppliercommadmin";
    url: "/suppliercommadmin";
    component: SupplierCommAdmin,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'suppliercommadmin',
//   loadComponent: () => import('./suppliercommadmin.component').then(m => m.SupplierCommAdmin),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/suppliercommadmin'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierCommAdmin')])