// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmList } from "./dmList.component";

    name: "app.documentmanagement.dmprocess.dmlist";
    url: "/dmlist";
    component: DmList,
    params:   { "data": null }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmlist',
//   loadComponent: () => import('./dmlist.component').then(m => m.DmList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmList')])