// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToPlanApprovalRelationFormView} from './projectToPlanApprovalRelationFormView.component';

  name: "app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationformview",
  url: "/projecttoplanapprovalrelationformview",
  component: ProjectToPlanApprovalRelationFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoplanapprovalrelationformview',
//   loadComponent: () => import('./projecttoplanapprovalrelationformview.component').then(m => m.ProjectToPlanApprovalRelationFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoplanapprovalrelationformview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToPlanApprovalRelationFormView')])