// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApqProcessReportTypeBodyAndClosing} from "./apqProcessReportTypeBodyAndClosing.component";

    name: "app.apqprocessreporttype.apqprocessreporttypebodyandclosing",
    url: "/apqprocessreporttypebodyandclosing",
    component: ApqProcessReportTypeBodyAndClosing
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqprocessreporttypebodyandclosing',
//   loadComponent: () => import('./apqprocessreporttypebodyandclosing.component').then(m => m.ApqProcessReportTypeBodyAndClosing),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqprocessreporttypebodyandclosing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqProcessReportTypeBodyAndClosing')]);