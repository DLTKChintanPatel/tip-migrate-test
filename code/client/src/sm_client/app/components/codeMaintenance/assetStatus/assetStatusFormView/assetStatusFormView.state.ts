// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetStatusFormView} from './assetStatusFormView.component';

  name: "app.codemaintenance.assetstatus.assetstatusformview",
  url: "/assetstatusformview",
  component: AssetStatusFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetstatusformview',
//   loadComponent: () => import('./assetstatusformview.component').then(m => m.AssetStatusFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetstatusformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetStatusFormView')]);