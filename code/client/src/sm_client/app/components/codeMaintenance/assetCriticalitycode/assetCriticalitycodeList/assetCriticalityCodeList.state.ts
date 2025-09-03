// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetCriticalityCodeList} from './assetCriticalityCodeList.component';

  name: "app.codemaintenance.assetcriticalitycode.assetcriticalitycodelist",
  url: "/assetcriticalitycodelist",
  component: AssetCriticalityCodeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetcriticalitycodelist',
//   loadComponent: () => import('./assetcriticalitycodelist.component').then(m => m.AssetCriticalityCodeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetcriticalitycodelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetCriticalityCodeList')]);