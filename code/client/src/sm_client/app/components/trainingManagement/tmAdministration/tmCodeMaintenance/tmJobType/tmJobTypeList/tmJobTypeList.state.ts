// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmJobTypeList} from './tmJobTypeList.component';

  name: "app.trainingmanagement.tmjobtype.tmjobtypelist";
  url: "/tmjobtypelist";
  component: TmJobTypeList
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmjobtypelist',
//   loadComponent: () => import('./tmjobtypelist.component').then(m => m.TmJobTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmjobtypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmJobTypeList')]);