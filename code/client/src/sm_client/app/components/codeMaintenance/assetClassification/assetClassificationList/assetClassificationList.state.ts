// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetClassificationList} from './assetClassificationList.component';

  name: "app.codemaintenance.assetclassification.assetclassificationlist";
  url: "/assetclassificationlist";
  component: AssetClassificationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetclassificationlist',
//   loadComponent: () => import('./assetclassificationlist.component').then(m => m.AssetClassificationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetclassificationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetClassificationList')]);