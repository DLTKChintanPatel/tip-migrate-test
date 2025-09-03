// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToNcrApprovalRelationQuery} from './projectToNcrApprovalRelationQuery.component';

  name: "app.projecttoncrapprovalrelation.projecttoncrapprovalrelationquery";
  url: "/projecttoncrapprovalrelationquery";
  component: ProjectToNcrApprovalRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoncrapprovalrelationquery',
//   loadComponent: () => import('./projecttoncrapprovalrelationquery.component').then(m => m.ProjectToNcrApprovalRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoncrapprovalrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToNcrApprovalRelationQuery')]);