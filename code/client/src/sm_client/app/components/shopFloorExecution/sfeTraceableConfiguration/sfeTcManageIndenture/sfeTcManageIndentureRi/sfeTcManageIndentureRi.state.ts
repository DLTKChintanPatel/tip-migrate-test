// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
  TcManageIndentureRiComponent
} from "../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindentureri',
  url:  '/sfetcmanageindentureri',
  component: TcManageIndentureRiComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetcmanageindentureri',
//   loadComponent: () => import('./sfetcmanageindentureri.component').then(m => m.TcManageIndentureRiComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetcmanageindentureri']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcManageIndentureRi')]);