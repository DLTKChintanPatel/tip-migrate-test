// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*

import { ApprovalGroupSupplierAccessComponent } from "./approvalGroupSupplierAccess.component";

  name: "app.approvalgroup.approvalgroupsupplieraccess",
  url: "/approvalgroupsupplieraccess",
  component: ApprovalGroupSupplierAccessComponent,

};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'approvalgroupsupplieraccess',
//   loadComponent: () => import('./approvalgroupsupplieraccess.component').then(m => m.ApprovalGroupSupplierAccessComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/approvalgroupsupplieraccess']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('approvalGroupSupplierAccess')]);