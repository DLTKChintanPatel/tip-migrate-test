// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmCommodityQuery } from "./amCommodityQuery.component";

    name: "app.amcommoditytocommonrelation.amcommodityquery";
    url: "/amcommodityquery";
    component: AmCommodityQuery
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommodityquery',
//   loadComponent: () => import('./commodityquery.component').then(m => m.AmCommodityQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommodityquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('commodityQuery')]);