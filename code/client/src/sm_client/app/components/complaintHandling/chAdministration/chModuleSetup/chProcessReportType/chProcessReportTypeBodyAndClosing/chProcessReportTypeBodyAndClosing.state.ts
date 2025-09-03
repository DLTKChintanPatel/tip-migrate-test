// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChProcessReportTypeBodyAndClosing} from "./chProcessReportTypeBodyAndClosing.component";

    name: "app.chprocessreporttype.chprocessreporttypebodyandclosing";
    url: "/chprocessreporttypebodyandclosing";
    component: ChProcessReportTypeBodyAndClosing
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chprocessreporttypebodyandclosing',
//   loadComponent: () => import('./chprocessreporttypebodyandclosing.component').then(m => m.ChProcessReportTypeBodyAndClosing),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chprocessreporttypebodyandclosing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chProcessReportTypeBodyAndClosing')]);