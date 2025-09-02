// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChForceCodeUsageComponent } from "./chForceCodeUsage.component";

    name: 'app.chtype.chcodeusage.chforcecodeusage',
    url: '/chforcecodeusage',
    component: ChForceCodeUsageComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chforcecodeusage',
//   loadComponent: () => import('./chforcecodeusage.component').then(m => m.ChForceCodeUsageComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chforcecodeusage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chForceCodeUsage')]);