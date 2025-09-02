// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpTypeParamsReportSetup } from './ipTypeParamsReportSetup.component';

  name: "app.iptypeparams.iptypeparamsreportsetup",
  url: "/iptypeparamsreportsetup",
  component: IpTypeParamsReportSetup
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'iptypeparamsreportsetup',
//   loadComponent: () => import('./iptypeparamsreportsetup.component').then(m => m.IpTypeParamsReportSetup),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/iptypeparamsreportsetup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipTypeParamsReportSetup')]);