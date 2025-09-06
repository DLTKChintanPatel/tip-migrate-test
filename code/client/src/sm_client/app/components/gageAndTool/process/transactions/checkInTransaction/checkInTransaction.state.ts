import { CheckInTransactionComponent } from './checkInTransaction.component';

// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CheckInTransactionComponent } from "./checkInTransaction.component";

    name: 'app.gtcheckintransaction',
    url: '/gtcheckintransaction',
    component: CheckInTransactionComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'gtcheckintransaction',
//   loadComponent: () => import('./checkInTransaction.component').then(m => m.CheckInTransactionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/gtcheckintransaction'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('checkInTransaction')])