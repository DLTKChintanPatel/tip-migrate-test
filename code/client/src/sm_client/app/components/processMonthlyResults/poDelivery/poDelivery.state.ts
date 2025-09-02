// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PoDelivery} from "./poDelivery.component";

    name: "app.processmonthlyresults.podelivery",
    url: "/podelivery",
    component: PoDelivery,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'podelivery',
//   loadComponent: () => import('./podelivery.component').then(m => m.PoDelivery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/podelivery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('PoDelivery')]);