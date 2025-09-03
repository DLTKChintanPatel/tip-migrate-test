// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TraceableElementTransactionsList} from './traceableElementTransactionsList.component';

  name: "app.traceableelementtransactions.traceableelementtransactionslist",
  url: "/traceableelementtransactionslist",
  component: TraceableElementTransactionsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'traceableelementtransactionslist',
//   loadComponent: () => import('./traceableelementtransactionslist.component').then(m => m.TraceableElementTransactionsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/traceableelementtransactionslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('traceableElementTransactionsList')]);