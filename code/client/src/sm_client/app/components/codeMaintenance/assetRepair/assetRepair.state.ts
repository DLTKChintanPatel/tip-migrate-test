// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetRepair} from './assetRepair.component';

export const assetRepairState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.assetrepair";
  url: "/assetrepair";
  component: AssetRepair,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetrepair',
//   loadComponent: () => import('./assetrepair.component').then(m => m.AssetRepair),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetrepair']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetRepair')]);