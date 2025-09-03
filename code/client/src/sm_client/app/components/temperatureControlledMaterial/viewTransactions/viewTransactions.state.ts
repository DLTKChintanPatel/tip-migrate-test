// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ViewTransactionsComponent } from './viewTransactions.component';

    name: 'app.viewtransactions',
    url: '/viewtransactions',
    component: ViewTransactionsComponent;
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewtransactions',
//   loadComponent: () => import('./viewtransactions.component').then(m => m.ViewTransactionsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewtransactions']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewTransactions')]);