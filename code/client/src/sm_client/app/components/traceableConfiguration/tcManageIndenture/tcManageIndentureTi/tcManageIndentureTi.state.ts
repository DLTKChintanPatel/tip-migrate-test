// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TcManageIndentureTiComponent} from "./tcManageIndentureTi.component";

    name: "app.traceableconfiguration.tcmanageindenture.tcmanageindentureti";
    url: "/tcmanageindentureti";
    component: TcManageIndentureTiComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmanageindentureti',
//   loadComponent: () => import('./tcmanageindentureti.component').then(m => m.TcManageIndentureTiComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmanageindentureti'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcManageIndentureTi')])