// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetClassificationQuery} from './assetClassificationQuery.component';

  name: "app.codemaintenance.assetclassification.assetclassificationquery";
  url: "/assetclassificationquery";
  component: AssetClassificationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetclassificationquery',
//   loadComponent: () => import('./assetclassificationquery.component').then(m => m.AssetClassificationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetclassificationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetClassificationQuery')]);