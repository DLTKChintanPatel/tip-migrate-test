// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CheckOutTransactionComponent } from "./checkOutTransaction.component";

    name: 'app.gtcheckouttransaction',
    url: '/gtcheckouttransaction',
    component: CheckOutTransactionComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'gtcheckouttransaction',
//   loadComponent: () => import('./checkouttransaction.component').then(m => m.CheckOutTransactionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/gtcheckouttransaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('checkOutTransaction')]);