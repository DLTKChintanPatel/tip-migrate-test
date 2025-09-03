// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RskProcessReportTypeBodyAndClosing} from "./rskProcessReportTypeBodyAndClosing.component";

    name: "app.rskprocessreporttype.rskprocessreporttypebodyandclosing";
    url: "/rskprocessreporttypebodyandclosing";
    component: RskProcessReportTypeBodyAndClosing
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskprocessreporttypebodyandclosing',
//   loadComponent: () => import('./rskprocessreporttypebodyandclosing.component').then(m => m.RskProcessReportTypeBodyAndClosing),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskprocessreporttypebodyandclosing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskProcessReportTypeBodyAndClosing')]);