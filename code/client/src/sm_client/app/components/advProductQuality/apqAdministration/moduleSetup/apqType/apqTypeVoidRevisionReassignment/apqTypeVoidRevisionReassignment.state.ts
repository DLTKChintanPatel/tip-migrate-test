// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApqTypeVoidRevisionReassignment} from './apqTypeVoidRevisionReassignment.component';

  name: "app.apqtype.apqtypevoidrevisionreassignment",
  url: "/apqtypevoidrevisionreassignment",
  component: ApqTypeVoidRevisionReassignment
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtypevoidrevisionreassignment',
//   loadComponent: () => import('./apqtypevoidrevisionreassignment.component').then(m => m.ApqTypeVoidRevisionReassignment),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtypevoidrevisionreassignment']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeVoidRevisionReassignment')]);