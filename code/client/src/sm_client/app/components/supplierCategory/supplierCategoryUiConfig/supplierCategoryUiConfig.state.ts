// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SupplierCategoryUiConfigComponent } from "./supplierCategoryUiConfig.component";

    name: "app.suppliercategory.suppliercategoryuiconfig",
    url: "/suppliercategoryuiconfig",
    component: SupplierCategoryUiConfigComponent,
    abstract: true
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'suppliercategoryuiconfig',
//   loadComponent: () => import('./suppliercategoryuiconfig.component').then(m => m.SupplierCategoryUiConfigComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/suppliercategoryuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierCategoryUiConfig')]);