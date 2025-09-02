// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TraceableElementTransactionsFormView} from './traceableElementTransactionsFormView.component';

  name: "app.traceableelementtransactions.traceableelementtransactionsformview",
  url: "/traceableelementtransactionsformview",
  component: TraceableElementTransactionsFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'traceableelementtransactionsformview',
//   loadComponent: () => import('./traceableelementtransactionsformview.component').then(m => m.TraceableElementTransactionsFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/traceableelementtransactionsformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('traceableElementTransactionsFormView')]);