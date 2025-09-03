// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpTypeParamsDefault } from './ipTypeParamsDefault.component';

  name: "app.iptypeparams.iptypeparamsdefault";
  url: "/iptypeparamsdefault";
  component: IpTypeParamsDefault
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iptypeparamsdefault',
//   loadComponent: () => import('./iptypeparamsdefault.component').then(m => m.IpTypeParamsDefault),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iptypeparamsdefault']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsDefault')]);