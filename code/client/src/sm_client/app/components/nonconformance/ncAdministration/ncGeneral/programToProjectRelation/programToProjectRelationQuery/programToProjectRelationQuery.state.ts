// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProgramToProjectRelationQuery} from './programToProjectRelationQuery.component';

  name: "app.programtoprojectrelation.programtoprojectrelationquery",
  url: "/programtoprojectrelationquery",
  component: ProgramToProjectRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'programtoprojectrelationquery',
//   loadComponent: () => import('./programtoprojectrelationquery.component').then(m => m.ProgramToProjectRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/programtoprojectrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('programToProjectRelationQuery')]);