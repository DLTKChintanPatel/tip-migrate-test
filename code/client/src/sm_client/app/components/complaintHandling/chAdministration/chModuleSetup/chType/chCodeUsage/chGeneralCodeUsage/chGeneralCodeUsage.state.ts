// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChGeneralCodeUsageComponent } from "./chGeneralCodeUsage.component";

    name: 'app.chtype.chcodeusage.chgeneralcodeusage',
    url: '/chgeneralcodeusage',
    component: ChGeneralCodeUsageComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chgeneralcodeusage',
//   loadComponent: () => import('./chgeneralcodeusage.component').then(m => m.ChGeneralCodeUsageComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chgeneralcodeusage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chGeneralCodeUsage')]);