// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcManageIndentureEventHistoryComponent } from "./tcManageIndentureEventHistory.component";

    name: "app.traceableconfiguration.tcmanageindenture.tcmanageindentureeventhistory";
    url: "/tcmanageindentureeventhistory";
    component: TcManageIndentureEventHistoryComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmanageindentureeventhistory',
//   loadComponent: () => import('./tcmanageindentureeventhistory.component').then(m => m.TcManageIndentureEventHistoryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmanageindentureeventhistory'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcManageIndentureEventHistory')])