// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToNcrApprovalRelationList} from './projectToNcrApprovalRelationList.component';

  name: "app.projecttoncrapprovalrelation.projecttoncrapprovalrelationlist",
  url: "/projecttoncrapprovalrelationlist",
  component: ProjectToNcrApprovalRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoncrapprovalrelationlist',
//   loadComponent: () => import('./projecttoncrapprovalrelationlist.component').then(m => m.ProjectToNcrApprovalRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoncrapprovalrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToNcrApprovalRelationList')]);