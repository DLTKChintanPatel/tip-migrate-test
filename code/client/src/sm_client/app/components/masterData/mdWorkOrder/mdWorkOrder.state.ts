// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { MdWorkOrderComponent } from "./mdWorkOrder.component";

  name: "app.masterdata.mdworkorder";
  url: "/mdworkorder";
  component: MdWorkOrderComponent,
  abstract: true;
  params: {
    accessType: null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdworkorder',
//   loadComponent: () => import('./mdworkorder.component').then(m => m.MdWorkOrderComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdworkorder'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdWorkOrder')])