// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmCommodityCodeList } from "./amCommodityCodeList.component";

    name: "app.amcommoditytocommonrelation.amcommoditycodelist",
    url: "/amcommoditycodelist",
    component: AmCommodityCodeList
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommoditycodelist',
//   loadComponent: () => import('./commoditycodelist.component').then(m => m.AmCommodityCodeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommoditycodelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('commodityCodeList')]);