// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetLimitationList} from './assetLimitationList.component';

  name: "app.codemaintenance.assetlimitation.assetlimitationlist";
  url: "/assetlimitationlist";
  component: AssetLimitationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetlimitationlist',
//   loadComponent: () => import('./assetlimitationlist.component').then(m => m.AssetLimitationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetlimitationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetLimitationList')]);