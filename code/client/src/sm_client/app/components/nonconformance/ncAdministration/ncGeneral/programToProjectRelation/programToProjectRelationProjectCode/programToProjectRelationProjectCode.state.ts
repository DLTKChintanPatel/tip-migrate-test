// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProgramToProjectRelationProjectCode} from './programToProjectRelationProjectCode.component';

  name: "app.programtoprojectrelation.programtoprojectrelationprojectcode";
  url: "/programtoprojectrelationprojectcode";
  component: ProgramToProjectRelationProjectCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'programtoprojectrelationprojectcode',
//   loadComponent: () => import('./programtoprojectrelationprojectcode.component').then(m => m.ProgramToProjectRelationProjectCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/programtoprojectrelationprojectcode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('programToProjectRelationProjectCode')]);