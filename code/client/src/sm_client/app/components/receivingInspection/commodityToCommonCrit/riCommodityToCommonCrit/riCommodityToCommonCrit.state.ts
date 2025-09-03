// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiCommodityToCommonCrit} from './riCommodityToCommonCrit.component';

  name: "app.ricommoditytocommonrelation.ricommoditytocommoncrit",
  url: "/ricommoditytocommoncrit",
  component: RiCommodityToCommonCrit
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommoditytocommoncrit',
//   loadComponent: () => import('./ricommoditytocommoncrit.component').then(m => m.RiCommodityToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommoditytocommoncrit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riCommodityToCommonCrit')]);