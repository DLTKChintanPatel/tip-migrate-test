// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CommodityToCommonCrit} from './commodityToCommonCrit.component';

  name: "app.ricommoditytocommonrelation";
  url: "/ricommoditytocommonrelation";
  component: CommodityToCommonCrit,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommoditytocommonrelation',
//   loadComponent: () => import('./commoditytocommoncrit.component').then(m => m.CommodityToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommoditytocommonrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('commodityToCommonCrit')]);