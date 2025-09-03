// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessMonthlyResults} from "./processMonthlyResults.component";

    name: "app.processmonthlyresults";
    url: "/processmonthlyresults";
    component: ProcessMonthlyResults,
    abstract: true
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processmonthlyresults',
//   loadComponent: () => import('./processmonthlyresults.component').then(m => m.ProcessMonthlyResults),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processmonthlyresults']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ProcessMonthlyResults')]);