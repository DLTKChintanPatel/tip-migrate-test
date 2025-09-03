// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToProgramRelationList} from './projectToProgramRelationList.component';

  name: "app.projecttoprogramrelation.projecttoprogramrelationlist";
  url: "/projecttoprogramrelationlist";
  component: ProjectToProgramRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoprogramrelationlist',
//   loadComponent: () => import('./projecttoprogramrelationlist.component').then(m => m.ProjectToProgramRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoprogramrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToProgramRelationList')]);