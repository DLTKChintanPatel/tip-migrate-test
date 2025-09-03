// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FmeProcessReportTypeBodyAndClosing} from "./fmeProcessReportTypeBodyAndClosing.component";

    name: "app.fmeprocessreporttype.fmeprocessreporttypebodyandclosing";
    url: "/fmeprocessreporttypebodyandclosing";
    component: FmeProcessReportTypeBodyAndClosing
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeprocessreporttypebodyandclosing',
//   loadComponent: () => import('./fmeprocessreporttypebodyandclosing.component').then(m => m.FmeProcessReportTypeBodyAndClosing),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeprocessreporttypebodyandclosing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeProcessReportTypeBodyAndClosing')]);