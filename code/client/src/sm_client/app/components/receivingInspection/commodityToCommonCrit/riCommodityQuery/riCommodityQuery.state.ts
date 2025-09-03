// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiCommodityQuery } from "./riCommodityQuery.component";

  name: "app.ricommoditytocommonrelation.ricommodityquery",
  url: "/ricommodityquery",
  component: RiCommodityQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommodityquery',
//   loadComponent: () => import('./ricommodityquery.component').then(m => m.RiCommodityQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommodityquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riCommodityQuery')]);