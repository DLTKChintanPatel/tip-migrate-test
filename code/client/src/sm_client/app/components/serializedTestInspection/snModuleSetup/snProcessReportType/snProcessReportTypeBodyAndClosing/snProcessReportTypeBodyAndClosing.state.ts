// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SnProcessReportTypeBodyAndClosing} from "./snProcessReportTypeBodyAndClosing.component";

    name: "app.snprocreporttype.snprocreporttypebody",
    url: "/snprocreporttypebody",
    component: SnProcessReportTypeBodyAndClosing
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snprocreporttypebody',
//   loadComponent: () => import('./snprocessreporttypebodyandclosing.component').then(m => m.SnProcessReportTypeBodyAndClosing),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snprocreporttypebody']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snProcessReportTypeBodyAndClosing')]);