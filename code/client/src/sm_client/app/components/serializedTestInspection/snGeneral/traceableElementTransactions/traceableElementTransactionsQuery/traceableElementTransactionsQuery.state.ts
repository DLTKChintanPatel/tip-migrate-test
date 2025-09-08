// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TraceableElementTransactionsQuery} from './traceableElementTransactionsQuery.component';

  name: "app.traceableelementtransactions.traceableelementtransactionsquery",
  url: "/traceableelementtransactionsquery",
  component: TraceableElementTransactionsQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'traceableelementtransactionsquery',
//   loadComponent: () => import('./traceableelementtransactionsquery.component').then(m => m.TraceableElementTransactionsQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/traceableelementtransactionsquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('traceableElementTransactionsQuery')])