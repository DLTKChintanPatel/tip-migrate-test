// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcManageIndentureComponent } from "./tcManageIndenture.component";

    name: "app.traceableconfiguration.tcmanageindenture",
    url: "/tcmanageindenture",
    component: TcManageIndentureComponent,
    abstract: true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmanageindenture',
//   loadComponent: () => import('./tcmanageindenture.component').then(m => m.TcManageIndentureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmanageindenture'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcManageIndenture')])