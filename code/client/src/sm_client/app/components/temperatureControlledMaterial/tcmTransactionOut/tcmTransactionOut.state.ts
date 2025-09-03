// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcmTransactionOutComponent } from "./tcmTransactionOut.component";

    name: 'app.tcmtransactionout';
    url: '/tcmtransactionout';
    component: TcmTransactionOutComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmtransactionout',
//   loadComponent: () => import('./tcmtransactionout.component').then(m => m.TcmTransactionOutComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmtransactionout']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcmTransactionOut')]);