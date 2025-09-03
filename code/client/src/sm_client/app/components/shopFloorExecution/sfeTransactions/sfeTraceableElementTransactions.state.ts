// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TraceableElementTransactions } from "../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.component";

  name: "app.shopfloorexecution.sfetransactions";
  url: "/sfetransactions";
  component: TraceableElementTransactions,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetransactions',
//   loadComponent: () => import('./sfetraceableelementtransactions.component').then(m => m.TraceableElementTransactions),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetransactions']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTraceableElementTransactions')]);