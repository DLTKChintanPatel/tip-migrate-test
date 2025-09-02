// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// import { ItemMasterPartNumber } from "src/sm_client/app/components/codeMaintenance/itemMaster/itemMasterPartNumber/itemMasterPartNumber.component";

  name: "app.accesscontrol.acsecuritygroup.itemmasteruiconfig.partnumber",
  url: "/partnumber",
  component: ItemMasterPartNumber,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'partnumber',
//   loadComponent: () => import('./itemmasteruiconfigpartnumber.component').then(m => m.ItemMasterPartNumber),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/partnumber']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('itemMasterUiConfigPartNumber')]);