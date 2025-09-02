// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewConsumableTransactionsQuery} from './viewConsumableTransactionsQuery.component';

  name: "app.viewconsumabletransactions.viewconsumabletransactionsquery",
  url: "/viewconsumabletransactionsquery",
  component: ViewConsumableTransactionsQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewconsumabletransactionsquery',
//   loadComponent: () => import('./viewconsumabletransactionsquery.component').then(m => m.ViewConsumableTransactionsQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewconsumabletransactionsquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewConsumableTransactionsQuery')]);