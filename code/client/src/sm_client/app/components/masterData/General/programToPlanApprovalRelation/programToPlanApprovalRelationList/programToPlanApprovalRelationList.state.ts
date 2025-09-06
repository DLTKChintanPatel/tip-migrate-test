// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProgramToPlanApprovalRelationList} from './programToPlanApprovalRelationList.component';

  name: "app.programtoplanapprovalrelation.programtoplanapprovalrelationlist",
  url: "/programtoplanapprovalrelationlist",
  component: ProgramToPlanApprovalRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'programtoplanapprovalrelationlist',
//   loadComponent: () => import('./programtoplanapprovalrelationlist.component').then(m => m.ProgramToPlanApprovalRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/programtoplanapprovalrelationlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('programToPlanApprovalRelationList')])