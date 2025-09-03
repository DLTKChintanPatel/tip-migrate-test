// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { ClassSchedulingListComponent } from "./classSchedulingList.component";

  name: "app.trainingmanagement.tmclassscheduling.classschedulinglist",
  url: "/classschedulinglist",
  component: ClassSchedulingListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'classschedulinglist',
//   loadComponent: () => import('./classschedulinglist.component').then(m => m.ClassSchedulingListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/classschedulinglist']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('classSchedulingList')]);