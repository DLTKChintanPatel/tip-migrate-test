// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetClassificationFormView} from './assetClassificationFormView.component';

  name: "app.codemaintenance.assetclassification.assetclassificationformview";
  url: "/assetclassificationformview";
  component: AssetClassificationFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetclassificationformview',
//   loadComponent: () => import('./assetclassificationformview.component').then(m => m.AssetClassificationFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetclassificationformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetClassificationFormView')]);