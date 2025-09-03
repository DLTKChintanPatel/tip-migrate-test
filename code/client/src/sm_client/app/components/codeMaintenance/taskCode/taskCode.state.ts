// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { TaskCode } from './taskCode.component'

  name: "app.codemaintenance.taskcode";
  url: "/taskcode";
  component: TaskCode,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'taskcode',
//   loadComponent: () => import('./taskcode.component').then(m => m.TaskCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/taskcode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TaskCode')]);