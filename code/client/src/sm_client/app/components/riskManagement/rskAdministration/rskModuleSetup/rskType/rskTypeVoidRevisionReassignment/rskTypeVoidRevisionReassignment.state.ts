// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeVoidRevisionReassignmentComponent } from "./rskTypeVoidRevisionReassignment.component";

  name: "app.rsktype.rsktypevoidrevisionreassignment",
  url: "/rsktypevoidrevisionreassignment",
  component: RskTypeVoidRevisionReassignmentComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktypevoidrevisionreassignment',
//   loadComponent: () => import('./rsktypevoidrevisionreassignments.component').then(m => m.RskTypeVoidRevisionReassignmentComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktypevoidrevisionreassignment']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeVoidRevisionReassignments')]);