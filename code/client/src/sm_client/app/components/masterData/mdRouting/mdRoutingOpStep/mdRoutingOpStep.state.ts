// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdRoutingOpStepComponent } from "./mdRoutingOpStep.component";

  name: "app.masterdata.mdrouting.mdroutingopstep";
  url: "/mdroutingopstep";
  component: MdRoutingOpStepComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdroutingopstep',
//   loadComponent: () => import('./mdroutingopstep.component').then(m => m.MdRoutingOpStepComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdroutingopstep'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdRoutingOpStep')])