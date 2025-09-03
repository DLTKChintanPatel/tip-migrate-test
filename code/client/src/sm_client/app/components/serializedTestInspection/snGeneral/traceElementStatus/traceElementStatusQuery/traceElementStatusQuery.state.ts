// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TraceElementStatusQuery} from './traceElementStatusQuery.component';

  name: "app.traceelementstatus.traceelementstatusquery";
  url: "/traceelementstatusquery";
  component: TraceElementStatusQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'traceelementstatusquery',
//   loadComponent: () => import('./traceelementstatusquery.component').then(m => m.TraceElementStatusQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/traceelementstatusquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('traceElementStatusQuery')]);