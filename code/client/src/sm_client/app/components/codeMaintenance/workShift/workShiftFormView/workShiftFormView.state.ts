// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {WorkShiftFormView} from "./workShiftFormView.component";

    name: "app.codemaintenance.workshift.workshiftformview";
    url: "/workshiftformview";
    component: WorkShiftFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workshiftformview',
//   loadComponent: () => import('./workshiftformview.component').then(m => m.WorkShiftFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workshiftformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workShiftFormView')]);