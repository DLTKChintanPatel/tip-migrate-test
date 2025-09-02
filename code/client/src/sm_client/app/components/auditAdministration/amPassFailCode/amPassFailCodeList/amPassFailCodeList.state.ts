// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmPassFailCodeList} from './amPassFailCodeList.component';

  name: "app.ampassfailcode.ampassfailcodelist",
  url: "/ampassfailcodelist",
  component: AmPassFailCodeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ampassfailcodelist',
//   loadComponent: () => import('./ampassfailcodelist.component').then(m => m.AmPassFailCodeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ampassfailcodelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amPassFailCodeList')]);