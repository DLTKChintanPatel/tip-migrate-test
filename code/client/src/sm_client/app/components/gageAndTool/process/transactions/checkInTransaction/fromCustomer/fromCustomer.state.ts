import { CheckInTransactionFromCustomerComponent } from './fromCustomer.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CheckInTransactionFromCustomerComponent } from "./fromCustomer.component";

    name: 'app.gtcheckintransaction.transferinfromcustomer',
    url: '/transactioninfromcustomer',
    component: CheckInTransactionFromCustomerComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'transactioninfromcustomer',
//   loadComponent: () => import('./fromCustomer.component').then(m => m.CheckInTransactionFromCustomerComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/transactioninfromcustomer'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('checkInTransactionFromCustomer')])