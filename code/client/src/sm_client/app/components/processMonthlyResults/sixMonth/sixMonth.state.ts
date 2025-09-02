// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SixMonth} from "./sixMonth.component";

    name: "app.processmonthlyresults.sixmonth",
    url: "/sixmonth",
    component: SixMonth,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sixmonth',
//   loadComponent: () => import('./sixmonth.component').then(m => m.SixMonth),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sixmonth']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('SixMonth')]);