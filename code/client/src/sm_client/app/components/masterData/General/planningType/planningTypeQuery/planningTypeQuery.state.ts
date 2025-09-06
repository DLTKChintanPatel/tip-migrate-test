// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PlanningTypeQuery} from './planningTypeQuery.component';

  name: "app.masterdata.planningtype.planningtypequery",
  url: "/planningtypequery",
  component: PlanningTypeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'planningtypequery',
//   loadComponent: () => import('./planningtypequery.component').then(m => m.PlanningTypeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/planningtypequery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('planningTypeQuery')])