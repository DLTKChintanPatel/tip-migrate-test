// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiMasterRelationFirstReceipt } from "./riMasterRelationFirstReceipt.component";

  name: "app.rimasterrelation.rimasterrelationfirstreceipt";
  url: "/rimasterrelationfirstreceipt";
  component: RiMasterRelationFirstReceipt
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimasterrelationfirstreceipt',
//   loadComponent: () => import('./rimasterrelationfirstreceipt.component').then(m => m.RiMasterRelationFirstReceipt),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimasterrelationfirstreceipt']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMasterRelationFirstReceipt')]);