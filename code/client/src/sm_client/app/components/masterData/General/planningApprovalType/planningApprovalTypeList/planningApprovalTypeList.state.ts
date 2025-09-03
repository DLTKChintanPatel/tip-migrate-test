// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PlanningApprovalTypeListComponent} from './planningApprovalTypeList.component';

  name: 'app.planningapprovaltype.planningapprovaltypelist';
  url: '/planningapprovaltypelist';
  component: PlanningApprovalTypeListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'planningapprovaltypelist',
//   loadComponent: () => import('./planningapprovallist.component').then(m => m.PlanningApprovalTypeListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/planningapprovaltypelist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('PlanningApprovalList')])