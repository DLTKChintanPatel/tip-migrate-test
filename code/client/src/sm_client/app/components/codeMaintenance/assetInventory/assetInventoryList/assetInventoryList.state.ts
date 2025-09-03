// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetInventoryList} from './assetInventoryList.component';

  name: "app.assetinventory.assetinventorylist";
  url: "/assetinventorylist";
  component: AssetInventoryList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetinventorylist',
//   loadComponent: () => import('./assetinventorylist.component').then(m => m.AssetInventoryList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetinventorylist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetInventoryList')]);