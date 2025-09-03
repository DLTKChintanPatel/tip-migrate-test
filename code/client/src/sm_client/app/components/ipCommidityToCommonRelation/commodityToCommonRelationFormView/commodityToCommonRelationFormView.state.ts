// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CommodityToCommonCriteria} from './commodityToCommonRelationFormView.component';

  name: "app.ipcommoditytocommonrelation.commoditytocommoncriteria",
  url: "/commoditytocommoncriteria",
  component: CommodityToCommonCriteria
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'commoditytocommoncriteria',
//   loadComponent: () => import('./commoditytocommoncrireria.component').then(m => m.CommodityToCommonCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/commoditytocommoncriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('commodityToCommonCrireria')]);