// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TransactionLog} from './transactionLog.component';

  name: "app.accesscontrol.transactionlog";
  url: "/transactionlog";
  component: TransactionLog,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'transactionlog',
//   loadComponent: () => import('./transactionlog.component').then(m => m.TransactionLog),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/transactionlog']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('transactionLog')]);