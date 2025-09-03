// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToProgramRelationQuery} from './projectToProgramRelationQuery.component';

  name: "app.projecttoprogramrelation.projecttoprogramrelationquery";
  url: "/projecttoprogramrelationquery";
  component: ProjectToProgramRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoprogramrelationquery',
//   loadComponent: () => import('./projecttoprogramrelationquery.component').then(m => m.ProjectToProgramRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoprogramrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToProgramRelationQuery')]);