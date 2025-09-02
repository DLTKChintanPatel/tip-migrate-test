// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetInventory} from './assetInventory.component';

export const assetInventoryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.assetinventory",
  url: "/assetinventory",
  component: AssetInventory,
  abstract: true,
  params: {
    "accessType": null,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetinventory',
//   loadComponent: () => import('./assetinventory.component').then(m => m.AssetInventory),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetinventory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetInventory')]);