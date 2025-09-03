// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ProjectToNcrApprovalRelationResult } from "./projectToNcrApprovalRelationResult.component";

  name: "app.projecttoncrapprovalrelation.projecttoncrapprovalrelationresult";
  url: "/projecttoncrapprovalrelationresult";
  component: ProjectToNcrApprovalRelationResult
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'projecttoncrapprovalrelationresult',
//   loadComponent: () => import('./projecttoncrapprovalrelationresult.component').then(m => m.ProjectToNcrApprovalRelationResult),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/projecttoncrapprovalrelationresult']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('projectToNcrApprovalRelationResult')]);