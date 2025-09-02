// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpTypeParamsComments } from './ipTypeParamsComments.component';

  name: "app.iptypeparams.iptypeparamscomments",
  url: "/iptypeparamscomments",
  component: IpTypeParamsComments
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iptypeparamscomments',
//   loadComponent: () => import('./iptypeparamscomments.component').then(m => m.IpTypeParamsComments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iptypeparamscomments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsComments')]);