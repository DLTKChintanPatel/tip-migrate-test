// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { ExportLicenseListComponent } from "./exportLicenseList.component";

  name: "app.accesscontrol.loginid.exportlicenselist",
  url: "/exportlicenselist",
  component: ExportLicenseListComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'exportlicenselist',
//   loadComponent: () => import('./exportlicenselist.component').then(m => m.ExportLicenseListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/exportlicenselist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('exportLicenseList')]);