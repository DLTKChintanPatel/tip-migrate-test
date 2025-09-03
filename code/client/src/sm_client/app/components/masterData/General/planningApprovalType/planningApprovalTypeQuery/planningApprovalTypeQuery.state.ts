// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {PlanningApprovalTypeQueryComponent} from './planningApprovalTypeQuery.component';

  name: 'app.planningapprovaltype.planningapprovaltypequery';
  url: '/planningapprovaltypequery';
  component: PlanningApprovalTypeQueryComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'planningapprovaltypequery',
//   loadComponent: () => import('./planningapprovaltypequery.component').then(m => m.PlanningApprovalTypeQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/planningapprovaltypequery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('PlanningApprovalTypeQuery')])