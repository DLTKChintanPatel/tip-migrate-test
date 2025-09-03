// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToPlanApprovalRelationQuery} from './projectToPlanApprovalRelationQuery.component';

  name: "app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationquery";
  url: "/projecttoplanapprovalrelationquery";
  component: ProjectToPlanApprovalRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoplanapprovalrelationquery',
//   loadComponent: () => import('./projecttoplanapprovalrelationquery.component').then(m => m.ProjectToPlanApprovalRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoplanapprovalrelationquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToPlanApprovalRelationQuery')])