// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpTypeParamsUiConfig } from './ipTypeParamsUiConfig.component';

  name: "app.iptypeparams.iptypeparamsuiconfig",
  url: "/iptypeparamsuiconfig",
  component: IpTypeParamsUiConfig;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iptypeparamsuiconfig',
//   loadComponent: () => import('./iptypeparamsuiconfig.component').then(m => m.IpTypeParamsUiConfig),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iptypeparamsuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsUiConfig')]);