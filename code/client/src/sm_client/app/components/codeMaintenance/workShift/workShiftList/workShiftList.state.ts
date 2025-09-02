// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { WorkShiftList } from "./workShiftList.component";

    name: "app.codemaintenance.workshift.workshiftlist",
    url: "/workShiftList",
    component: WorkShiftList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workShiftList',
//   loadComponent: () => import('./workshiftlist.component').then(m => m.WorkShiftList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workShiftList']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workShiftList')]);