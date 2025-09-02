// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
  TcManageIndentureTiComponent
} from "../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureti',
  url:  '/sfetcmanageindentureti',
  component: TcManageIndentureTiComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetcmanageindentureti',
//   loadComponent: () => import('./sfetcmanageindentureti.component').then(m => m.TcManageIndentureTiComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetcmanageindentureti']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcManageIndentureTi')]);