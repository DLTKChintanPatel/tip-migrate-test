// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcDetail } from "src/sm_client/app/components/traceableConfiguration/tcDetail/tcDetail.component";

  name: "app.snparams.snparamsuiconfig.tcdetail",
  url: "/tcdetail",
  component: TcDetail
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcdetail',
//   loadComponent: () => import('./uiconfigtcdetail.component').then(m => m.TcDetail),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcdetail']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('uiConfigTcDetail')]);