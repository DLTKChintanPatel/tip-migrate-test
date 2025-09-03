// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TcManageIndentureRiComponent} from "./tcManageIndentureRi.component";

    name: "app.traceableconfiguration.tcmanageindenture.tcmanageindentureri";
    url: "/tcmanageindentureri";
    component: TcManageIndentureRiComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmanageindentureri',
//   loadComponent: () => import('./tcmanageindentureri.component').then(m => m.TcManageIndentureRiComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmanageindentureri'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcManageIndentureRi')])