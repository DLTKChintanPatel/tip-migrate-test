// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SupplierStatusList} from './supplierStatusList.component';

  name: "app.codemaintenance.supplierstatus.supplierstatuslist",
  url: "/supplierstatuslist",
  component: SupplierStatusList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'supplierstatuslist',
//   loadComponent: () => import('./supplierstatuslist.component').then(m => m.SupplierStatusList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/supplierstatuslist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierStatusList')])