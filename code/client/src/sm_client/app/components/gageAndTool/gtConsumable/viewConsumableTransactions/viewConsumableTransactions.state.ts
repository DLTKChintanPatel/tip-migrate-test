// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewConsumableTransactions} from './viewConsumableTransactions.component';

  name: "app.viewconsumabletransactions",
  url: "/viewconsumabletransactions",
  component: ViewConsumableTransactions,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewconsumabletransactions',
//   loadComponent: () => import('./viewconsumabletransactions.component').then(m => m.ViewConsumableTransactions),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewconsumabletransactions']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewConsumableTransactions')]);