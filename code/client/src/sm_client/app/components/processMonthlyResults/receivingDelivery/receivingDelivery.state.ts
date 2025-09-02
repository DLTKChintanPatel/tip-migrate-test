// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ReceivingDelivery} from "./receivingDelivery.component";

    name: "app.processmonthlyresults.receivingdelivery",
    url: "/receivingdelivery",
    component: ReceivingDelivery,
    params: {
        "ratingBySupplier":      null,
        "ratingByPartNumber":    null,
        "ratingByCommodityCode": null,
        "supplier":              null,
        "ratingMonth":           null,
        "ratingYear":            null,
        "businessUnit":          null,
        "doNotCalculateRating":  null
      }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'receivingdelivery',
//   loadComponent: () => import('./receivingdelivery.component').then(m => m.ReceivingDelivery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/receivingdelivery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ReceivingDelivery')]);