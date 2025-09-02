// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeRelApprovalGroup } from './rskTypeRelApprovalGroup.component';

  name: "app.rsktype.rsktyperelations.rsktyperelapprovalgroup",
  url: "/rsktyperelapprovalgroup",
  component: RskTypeRelApprovalGroup,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktyperelapprovalgroup',
//   loadComponent: () => import('./rsktyperelapprovalgroup.component').then(m => m.RskTypeRelApprovalGroup),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktyperelapprovalgroup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeRelApprovalGroup')]);