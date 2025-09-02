// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { TraceableBOMQueryComponent } from "./traceableBOMQuery.component";

  name: "app.traceablebom.traceablebomquery",
  url: "/traceablebomquery",
  component: TraceableBOMQueryComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'traceablebomquery',
//   loadComponent: () => import('./traceablebomquery.component').then(m => m.TraceableBOMQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/traceablebomquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('traceableBOMQuery')]);