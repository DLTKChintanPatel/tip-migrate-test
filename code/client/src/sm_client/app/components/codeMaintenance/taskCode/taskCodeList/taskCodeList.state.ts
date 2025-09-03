// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TaskCodeList} from './taskCodeList.component';

  name: "app.codemaintenance.taskcode.taskcodelist",
  url: "/taskcodelist",
  component: TaskCodeList
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'taskcodelist',
//   loadComponent: () => import('./taskcodelist.component').then(m => m.TaskCodeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/taskcodelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TaskCodeList')]);