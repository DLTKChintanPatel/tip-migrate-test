// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TraceableElementTransactionsFormView } from "../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.component";

  name: "app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionsformview",
  url: "/sfetraceableelementtransactionsformview",
  component: TraceableElementTransactionsFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetraceableelementtransactionsformview',
//   loadComponent: () => import('./sfetraceableelementtransactionsformview.component').then(m => m.TraceableElementTransactionsFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetraceableelementtransactionsformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTraceableElementTransactionsFormView')]);