// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetRepairFormView} from './assetRepairFormView.component';

  name: "app.assetrepair.assetrepairformview",
  url: "/assetrepairformview",
  component: AssetRepairFormView,
  params: {
    "ncsn":     null,
    "ncNumber": null,
    "ncStatus": null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetrepairformview',
//   loadComponent: () => import('./assetrepairformview.component').then(m => m.AssetRepairFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetrepairformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetRepairFormView')]);