// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewConsumableTransactionsList} from './viewConsumableTransactionsList.component';

  name: "app.viewconsumabletransactions.viewconsumabletransactionslist";
  url: "/viewconsumabletransactionslist";
  component: ViewConsumableTransactionsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewconsumabletransactionslist',
//   loadComponent: () => import('./viewconsumabletransactionslist.component').then(m => m.ViewConsumableTransactionsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewconsumabletransactionslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewConsumableTransactionsList')]);