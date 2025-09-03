// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToProgramRelationProgramCode} from './projectToProgramRelationProgramCode.component';

  name: "app.projecttoprogramrelation.projecttoprogramrelationprogramcode";
  url: "/projecttoprogramrelationprogrampode";
  component: ProjectToProgramRelationProgramCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoprogramrelationprogrampode',
//   loadComponent: () => import('./projecttoprogramrelationprogramcode.component').then(m => m.ProjectToProgramRelationProgramCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoprogramrelationprogrampode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToProgramRelationProgramCode')]);