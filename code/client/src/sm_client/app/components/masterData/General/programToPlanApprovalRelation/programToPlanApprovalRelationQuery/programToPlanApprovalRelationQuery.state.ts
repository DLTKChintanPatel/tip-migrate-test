// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProgramToPlanApprovalRelationQuery} from './programToPlanApprovalRelationQuery.component';

  name: "app.programtoplanapprovalrelation.programtoplanapprovalrelationquery",
  url: "/programtoplanapprovalrelationquery",
  component: ProgramToPlanApprovalRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'programtoplanapprovalrelationquery',
//   loadComponent: () => import('./programtoplanapprovalrelationquery.component').then(m => m.ProgramToPlanApprovalRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/programtoplanapprovalrelationquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('programToPlanApprovalRelationQuery')])