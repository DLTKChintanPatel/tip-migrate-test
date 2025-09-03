// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcVoidList} from './ncVoidList.component';

  name: "app.ncvoid.ncvoidlist";
  url: "/ncvoidlist";
  component: NcVoidList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncvoidlist',
//   loadComponent: () => import('./ncvoidlist.component').then(m => m.NcVoidList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncvoidlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncVoidList')]);