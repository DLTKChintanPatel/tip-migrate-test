// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CommodityToCommonList } from "./commodityToCommonRelationList.component";

  name: "app.ipcommoditytocommonrelation.commoditytocommonlist";
  url: "/commoditytocommonlist";
  component: CommodityToCommonList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'commoditytocommonlist',
//   loadComponent: () => import('./commoditytocommonlist.component').then(m => m.CommodityToCommonList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/commoditytocommonlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('commodityToCommonList')]);