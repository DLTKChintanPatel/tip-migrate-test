// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmRelease } from "./dmRelease.component";

    name: "app.documentmanagement.dmprocess.dmrelease",
    url: "/dmrelease",
    component: DmRelease,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmrelease',
//   loadComponent: () => import('./dmrelease.component').then(m => m.DmRelease),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmrelease'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmRelease')])