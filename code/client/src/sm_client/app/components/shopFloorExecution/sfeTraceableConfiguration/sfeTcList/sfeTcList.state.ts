// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcList } from "../../../traceableConfiguration/tcList/tcList.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetclist',
  url:  '/sfetclist',
  component: TcList,
  params: {
    "accessType": null
  },
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetclist',
//   loadComponent: () => import('./sfetclist.component').then(m => m.TcList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetclist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcList')]);