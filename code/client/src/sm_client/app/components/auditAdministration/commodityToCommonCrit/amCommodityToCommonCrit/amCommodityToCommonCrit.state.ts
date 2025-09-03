// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmCommodityToCommonCrit } from "./amCommodityToCommonCrit.component";

    name: "app.amcommoditytocommonrelation.amcommoditytocommoncrit";
    url: "/amcommoditytocommoncrit";
    component: AmCommodityToCommonCrit
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommoditytocommoncrit',
//   loadComponent: () => import('./commoditytocommoncrit.component').then(m => m.AmCommodityToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommoditytocommoncrit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('commoditytocommoncrit')]);