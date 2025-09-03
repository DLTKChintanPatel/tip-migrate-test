// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmSchedulingComponent } from "./tmScheduling.component";

  name: "app.trainingmanagement.tmclassscheduling.tmscheduling",
  url: "/tmscheduling",
  component: TmSchedulingComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmscheduling',
//   loadComponent: () => import('./tmscheduling.component').then(m => m.TmSchedulingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmscheduling']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmScheduling')]);