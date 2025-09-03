// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetInventoryQuery} from './assetInventoryQuery.component';

  name: "app.assetinventory.assetinventoryquery";
  url: "/assetinventoryquery";
  component: AssetInventoryQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetinventoryquery',
//   loadComponent: () => import('./assetinventoryquery.component').then(m => m.AssetInventoryQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetinventoryquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetInventoryQuery')]);