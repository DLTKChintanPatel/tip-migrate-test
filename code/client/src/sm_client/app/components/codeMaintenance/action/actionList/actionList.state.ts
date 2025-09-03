// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ActionList} from './actionList.component';

  name: "app.codemaintenance.action.actionlist",
  url: "/actionlist",
  component: ActionList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'actionlist',
//   loadComponent: () => import('./actionlist.component').then(m => m.ActionList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/actionlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('actionList')]);