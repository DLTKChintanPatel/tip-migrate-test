// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TcManageIndentureConfigComponent} from "./tcManageIndentureConfig.component";

    name: "app.traceableconfiguration.tcmanageindenture.tcmanageindentureconfig";
    url: "/tcmanageindentureconfig";
    component:TcManageIndentureConfigComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmanageindentureconfig',
//   loadComponent: () => import('./tcmanageindentureconfig.component').then(m => m.TcManageIndentureConfigComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmanageindentureconfig'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcManageIndentureConfig')])