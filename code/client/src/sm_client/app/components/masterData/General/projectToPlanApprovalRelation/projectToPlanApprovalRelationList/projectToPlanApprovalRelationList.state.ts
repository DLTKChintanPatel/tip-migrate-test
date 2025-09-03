// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToPlanApprovalRelationList} from './projectToPlanApprovalRelationList.component';

  name: "app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationlist";
  url: "/projecttoplanapprovalrelationlist";
  component: ProjectToPlanApprovalRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoplanapprovalrelationlist',
//   loadComponent: () => import('./projecttoplanapprovalrelationlist.component').then(m => m.ProjectToPlanApprovalRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoplanapprovalrelationlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToPlanApprovalRelationList')])