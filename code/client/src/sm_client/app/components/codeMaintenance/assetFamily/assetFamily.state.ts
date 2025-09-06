// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AssetFamily} from './assetFamily.component';

  name: "app.codemaintenance.assetfamily",
  url: "/assetfamily",
  component: AssetFamily,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'assetfamily',
//   loadComponent: () => import('./assetfamily.component').then(m => m.AssetFamily),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/assetfamily'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('assetFamily')])