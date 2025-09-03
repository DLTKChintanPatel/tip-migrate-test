// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpTypeParamsList } from './iptypeParamsList.component';

  name: "app.iptypeparams.iptypeparamslist",
  url: "/iptypeparamslist",
  component: IpTypeParamsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iptypeparamslist',
//   loadComponent: () => import('./iptypeparamslist.component').then(m => m.IpTypeParamsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iptypeparamslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsList')]);