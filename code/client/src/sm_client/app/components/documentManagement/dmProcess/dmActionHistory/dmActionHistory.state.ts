// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmActionHistory } from "./dmActionHistory.component";

    name: "app.documentmanagement.dmprocess.dmactionhistory",
    url: "/dmactionhistory",
    component: DmActionHistory,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmactionhistory',
//   loadComponent: () => import('./dmactionhistory.component').then(m => m.DmActionHistory),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmactionhistory'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmActionHistory')])