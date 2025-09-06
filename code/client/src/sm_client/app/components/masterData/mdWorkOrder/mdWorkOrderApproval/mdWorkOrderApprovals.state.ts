// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { MdWorkOrderApprovalsComponent } from "./mdWorkOrderApprovals.component";

  name: "app.masterdata.mdworkorder.mdworkorderapprovals",
  url: "/mdworkorderapprovals",
  component: MdWorkOrderApprovalsComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdworkorderapprovals',
//   loadComponent: () => import('./mdworkorderapprovals.component').then(m => m.MdWorkOrderApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdworkorderapprovals'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdWorkOrderApprovals')])