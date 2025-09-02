// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
  TcManageIndentureNcComponent
} from "../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturenc',
  url:  '/sfetcmanageindenturenc',
  component: TcManageIndentureNcComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetcmanageindenturenc',
//   loadComponent: () => import('./sfetcmanageindenturenc.component').then(m => m.TcManageIndentureNcComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetcmanageindenturenc']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcManageIndentureNc')]);