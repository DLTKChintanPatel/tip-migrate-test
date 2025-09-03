// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PlanningApprovalTypeComponent } from "./planningApprovalType.component";

  name: 'app.planningapprovaltype';
  url: '/planningapprovaltype';
  component: PlanningApprovalTypeComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'planningapprovaltype',
//   loadComponent: () => import('./planningapprovaltype.component').then(m => m.PlanningApprovalTypeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/planningapprovaltype'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('PlanningApprovalType')])