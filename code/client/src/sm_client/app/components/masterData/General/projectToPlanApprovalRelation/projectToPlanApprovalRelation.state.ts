// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToPlanApprovalRelation} from './projectToPlanApprovalRelation.component';

  name: "app.masterdata.projecttoplanapprovalrelation",
  url: "/projecttoplanapprovalrelation",
  component: ProjectToPlanApprovalRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoplanapprovalrelation',
//   loadComponent: () => import('./projecttoplanapprovalrelation.component').then(m => m.ProjectToPlanApprovalRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoplanapprovalrelation'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToPlanApprovalRelation')])