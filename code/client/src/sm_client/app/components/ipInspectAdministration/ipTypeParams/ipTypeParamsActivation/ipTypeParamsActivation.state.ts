// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpTypeParamsActivation } from './iptypeParamsActivation.component';

  name: "app.iptypeparams.iptypeparamsactivation",
  url: "/iptypeparamsactivation",
  component: IpTypeParamsActivation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iptypeparamsactivation',
//   loadComponent: () => import('./iptypeparamsactivation.component').then(m => m.IpTypeParamsActivation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iptypeparamsactivation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsActivation')]);