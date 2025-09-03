// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqTaskPlanComponent } from "./apqTaskPlan.component";

  name: "app.advproductquality.apqtaskplan",
  url: "/apqtaskplan",
  component: ApqTaskPlanComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtaskplan',
//   loadComponent: () => import('./apqtaskplan.component').then(m => m.ApqTaskPlanComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtaskplan']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTaskPlan')]);