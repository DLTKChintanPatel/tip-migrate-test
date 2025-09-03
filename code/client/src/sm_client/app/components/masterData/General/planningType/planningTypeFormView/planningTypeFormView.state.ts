// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PlanningTypeFormView} from './planningTypeFormView.component';

  name: "app.masterdata.planningtype.planningtypeformview";
  url: "/planningtypeformview";
  component: PlanningTypeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'planningtypeformview',
//   loadComponent: () => import('./planningtypeformview.component').then(m => m.PlanningTypeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/planningtypeformview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('planningTypeFormView')])