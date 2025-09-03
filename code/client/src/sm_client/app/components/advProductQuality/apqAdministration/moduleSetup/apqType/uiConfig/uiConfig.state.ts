// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqTypeUiConfig } from './uiConfig.component';

  name: "app.apqtype.apqtypeuiconfig";
  url: "/apqtypeuiconfig";
  component: ApqTypeUiConfig,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtypeuiconfig',
//   loadComponent: () => import('./apqtypeuiconfig.component').then(m => m.ApqTypeUiConfig),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtypeuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeUiConfig')]);