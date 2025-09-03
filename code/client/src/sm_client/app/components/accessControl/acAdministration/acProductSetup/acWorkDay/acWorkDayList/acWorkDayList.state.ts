// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AcWorkDayList} from './acWorkDayList.component';

  name: "app.accesscontrol.acworkday.acworkdaylist";
  url: "/acworkdaylist";
  component: AcWorkDayList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acworkdaylist',
//   loadComponent: () => import('./acworkdaylist.component').then(m => m.AcWorkDayList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acworkdaylist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acWorkDayList')]);