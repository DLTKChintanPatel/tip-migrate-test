// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChCodeUsageComponent } from "./chCodeUsage.component";

    name: 'app.chtype.chcodeusage',
    url: '/chcodeusage',
    component: ChCodeUsageComponent,
    abstract: true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chcodeusage',
//   loadComponent: () => import('./chcodeusage.component').then(m => m.ChCodeUsageComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chcodeusage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chCodeUsage')]);