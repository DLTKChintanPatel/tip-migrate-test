// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiClauseIdList} from './riClauseIdList.component';

  name: "app.riclausetocommonrelation.riclauseidlist",
  url: "/riclauseidlist",
  component: RiClauseIdList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riclauseidlist',
//   loadComponent: () => import('./riclauseidlist.component').then(m => m.RiClauseIdList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riclauseidlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riClauseIdList')]);