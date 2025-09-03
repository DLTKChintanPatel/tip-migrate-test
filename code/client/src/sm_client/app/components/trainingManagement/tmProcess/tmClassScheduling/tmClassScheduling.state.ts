// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmClassSchedulingComponent } from "./tmClassScheduling.component";

  name: "app.trainingmanagement.tmclassscheduling",
  url: "/tmclassscheduling",
  component: TmClassSchedulingComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmclassscheduling',
//   loadComponent: () => import('./tmclassscheduling.component').then(m => m.TmClassSchedulingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmclassscheduling']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmClassScheduling')]);