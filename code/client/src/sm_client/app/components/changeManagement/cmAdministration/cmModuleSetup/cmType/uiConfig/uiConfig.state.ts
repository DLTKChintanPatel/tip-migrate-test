// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeUiConfig } from './uiConfig.component';

  name: "app.cmtype.cmtypeuiconfig",
  url: "/cmtypeuiconfig",
  component: CmTypeUiConfig;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypeuiconfig',
//   loadComponent: () => import('./cmtypeuiconfig.component').then(m => m.CmTypeUiConfig),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypeuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeUiConfig')]);