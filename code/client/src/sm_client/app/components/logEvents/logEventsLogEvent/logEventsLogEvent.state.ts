// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import {LogEventsLogEvent} from "./logEventsLogEvent.component";

    name: "app.logevents.logeventslogevent";
    url: "/logeventslogevent";
    component: LogEventsLogEvent
}

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'logeventslogevent',
//   loadComponent: () => import('./logeventslogevent.component').then(m => m.LogEventsLogEvent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/logeventslogevent']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('logEventsLogEvent')]);