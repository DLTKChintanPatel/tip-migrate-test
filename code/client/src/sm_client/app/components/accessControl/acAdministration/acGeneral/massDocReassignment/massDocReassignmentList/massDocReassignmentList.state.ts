// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {MassDocReassignmentList} from './massDocReassignmentList.component';

  name: "app.massdocreassignment.massdocreassignmentlist",
  url: "/massdocreassignmentlist",
  component: MassDocReassignmentList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'massdocreassignmentlist',
//   loadComponent: () => import('./massdocreassignmentlist.component').then(m => m.MassDocReassignmentList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/massdocreassignmentlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('massDocReassignmentList')]);