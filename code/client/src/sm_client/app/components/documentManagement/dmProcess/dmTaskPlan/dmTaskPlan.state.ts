// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmTaskPlanComponent } from "./dmTaskPlan.component";

  name: "app.documentmanagement.dmprocess.dmtaskplan",
  url: "/dmtaskplan",
  component: DmTaskPlanComponent;
  params: {
    "currentLetter":    null,
    "fromState":        null,
    "lineNumber":       null,
    "recordIsViewOnly": false
  }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmtaskplan',
//   loadComponent: () => import('./dmtaskplan.component').then(m => m.DmTaskPlanComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmtaskplan'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmTaskPlan')])