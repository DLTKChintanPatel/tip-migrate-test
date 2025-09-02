// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Criteria} from './criteria.component';

  name: "app.riparameters.criteria",
  url: "/criteria",
  component: Criteria
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'criteria',
//   loadComponent: () => import('./criteria.component').then(m => m.Criteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/criteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('criteria')]);