// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
  TcManageIndentureRoutingComponent
} from "../../../../traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture.sfetcmanageindenturerouting',
  url:  '/sfetcmanageindenturerouting',
  component: TcManageIndentureRoutingComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetcmanageindenturerouting',
//   loadComponent: () => import('./sfetcmanageindenturerouting.component').then(m => m.TcManageIndentureRoutingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetcmanageindenturerouting'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('sfeTcManageIndentureRouting')])