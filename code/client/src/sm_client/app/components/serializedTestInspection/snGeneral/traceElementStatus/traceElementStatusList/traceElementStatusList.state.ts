// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TraceElementStatusList} from './traceElementStatusList.component';

  name: "app.traceelementstatus.traceelementstatuslist";
  url: "/traceelementstatuslist";
  component: TraceElementStatusList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'traceelementstatuslist',
//   loadComponent: () => import('./traceelementstatuslist.component').then(m => m.TraceElementStatusList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/traceelementstatuslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('traceElementStatusList')]);