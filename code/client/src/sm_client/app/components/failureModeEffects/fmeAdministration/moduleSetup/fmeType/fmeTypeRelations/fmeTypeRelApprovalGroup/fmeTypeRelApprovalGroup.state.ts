// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeRelApprovalGroupComponent } from './fmeTypeRelApprovalGroup.component';

  name: "app.fmetype.fmetyperelations.fmetyperelapprovalgroup",
  url: "/fmetyperelapprovalgroup",
  component: FmeTypeRelApprovalGroupComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetyperelapprovalgroup',
//   loadComponent: () => import('./fmetyperelapprovalgroup.component').then(m => m.FmeTypeRelApprovalGroupComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetyperelapprovalgroup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeRelApprovalGroup')]);