// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetLimitationQuery} from './assetLimitationQuery.component';

  name: "app.codemaintenance.assetlimitation.assetlimitationquery";
  url: "/assetlimitationquery";
  component: AssetLimitationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetlimitationquery',
//   loadComponent: () => import('./assetlimitationquery.component').then(m => m.AssetLimitationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetlimitationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetLimitationQuery')]);