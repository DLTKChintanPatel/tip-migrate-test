// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProjectToNcrApprovalRelation} from './projectToNcrApprovalRelation.component';

  name: "app.projecttoncrapprovalrelation";
  url: "/projecttoncrapprovalrelation";
  component: ProjectToNcrApprovalRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoncrapprovalrelation',
//   loadComponent: () => import('./projecttoncrapprovalrelation.component').then(m => m.ProjectToNcrApprovalRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoncrapprovalrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToNcrApprovalRelation')]);