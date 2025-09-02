// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcmTransactionInComponent } from "./tcmTransactionIn.component";

    name: 'app.tcmtransactionin',
    url: '/tcmtransactionin',
    component: TcmTransactionInComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmtransactionin',
//   loadComponent: () => import('./tcmtransactionin.component').then(m => m.TcmTransactionInComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmtransactionin']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcmTransactionIn')]);