// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PlanningType }  from './planningType.component';

  name: "app.masterdata.planningtype",
  url: "/planningtype",
  component: PlanningType;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'planningtype',
//   loadComponent: () => import('./planningtype.component').then(m => m.PlanningType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/planningtype'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('planningType')])