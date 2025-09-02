// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcDetail } from "../../../traceableConfiguration/tcDetail/tcDetail.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail',
  url:  '/sfetcdetail',
  component: TcDetail,
  params: {
    "serialNum":  null,
    "partNumber": null,
    "snSetup":    null,
    "snPwadmin":  null,
    "ulsn":       null,
    "accessType": null
   },
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetcdetail',
//   loadComponent: () => import('./sfetcdetail.component').then(m => m.TcDetail),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetcdetail']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcDetail')]);