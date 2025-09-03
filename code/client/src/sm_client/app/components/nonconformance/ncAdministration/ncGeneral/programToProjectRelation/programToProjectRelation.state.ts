// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProgramToProjectRelation} from './programToProjectRelation.component';

  name: "app.programtoprojectrelation",
  url: "/programtoprojectrelation",
  component: ProgramToProjectRelation;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'programtoprojectrelation',
//   loadComponent: () => import('./programtoprojectrelation.component').then(m => m.ProgramToProjectRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/programtoprojectrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('programToProjectRelation')]);