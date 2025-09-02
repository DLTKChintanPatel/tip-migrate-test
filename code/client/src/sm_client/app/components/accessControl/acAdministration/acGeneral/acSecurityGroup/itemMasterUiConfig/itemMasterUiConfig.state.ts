// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ItemMasterUiConfigComponent } from "./itemMasterUiConfig.component";

  name: "app.accesscontrol.acsecuritygroup.itemmasteruiconfig",
  url: "/acsecuritygroup/itemmasteruiconfig",
  component: ItemMasterUiConfigComponent,
  abstract: true,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygroup/itemmasteruiconfig',
//   loadComponent: () => import('./itemmasteruiconfig.component').then(m => m.ItemMasterUiConfigComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygroup/itemmasteruiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('itemMasterUiConfig')]);