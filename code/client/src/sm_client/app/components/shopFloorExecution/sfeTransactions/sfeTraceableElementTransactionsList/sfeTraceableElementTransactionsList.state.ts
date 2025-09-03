// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TraceableElementTransactionsList } from "../../../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.component";

  name: "app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist";
  url: "/sfetraceableelementtransactionslist";
  component: TraceableElementTransactionsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetraceableelementtransactionslist',
//   loadComponent: () => import('./sfetraceableelementtransactionslist.component').then(m => m.TraceableElementTransactionsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetraceableelementtransactionslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTraceableElementTransactionsList')]);