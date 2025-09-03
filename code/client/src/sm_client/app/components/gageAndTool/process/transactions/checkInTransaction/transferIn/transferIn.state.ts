// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CheckInTranssactionTransferInComponent } from "./transferIn.component";

    name: 'app.gtcheckintransaction.transactionintransferin',
    url: '/transactionintransferin',
    component:CheckInTranssactionTransferInComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'transactionintransferin',
//   loadComponent: () => import('./checkintransactiontransferin.component').then(m => m.CheckInTranssactionTransferInComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/transactionintransferin']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('checkIntransactionTransferIn')]);