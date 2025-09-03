// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TaskCodeQuery} from './taskCodeQuery.component';

  name: "app.codemaintenance.taskcode.taskcodequery";
  url: "/taskcodequery";
  component: TaskCodeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'taskcodequery',
//   loadComponent: () => import('./taskcodequery.component').then(m => m.TaskCodeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/taskcodequery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TaskCodeQuery')]);