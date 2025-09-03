// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TransactionLogList} from './transactionLogList.component';

  name: "app.accesscontrol.transactionlog.transactionloglist";
  url: "/transactionloglist";
  component: TransactionLogList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'transactionloglist',
//   loadComponent: () => import('./transactionloglist.component').then(m => m.TransactionLogList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/transactionloglist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('transactionLogList')]);