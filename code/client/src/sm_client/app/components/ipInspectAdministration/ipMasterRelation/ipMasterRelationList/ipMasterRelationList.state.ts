// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IpMasterRelationList} from './ipMasterRelationList.component';

  name: "app.ipmasterrelation.ipmasterrelationlist",
  url: "/ipmasterrelationlist",
  component: IpMasterRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipmasterrelationlist',
//   loadComponent: () => import('./ipmasterrelationlist.component').then(m => m.IpMasterRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipmasterrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipMasterRelationList')]);