// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
  TcManageIndentureDmComponent
} from "../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturedm',
  url:  '/sfetcmanageindenturedm',
  component: TcManageIndentureDmComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetcmanageindenturedm',
//   loadComponent: () => import('./sfetcmanageindenturedm.component').then(m => m.TcManageIndentureDmComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetcmanageindenturedm']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcManageIndentureDm')]);