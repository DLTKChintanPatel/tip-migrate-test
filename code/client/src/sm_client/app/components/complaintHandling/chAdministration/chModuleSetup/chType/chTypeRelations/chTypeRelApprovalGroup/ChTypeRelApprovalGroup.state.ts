// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeRelApprovalGroupComponent } from './ChTypeRelApprovalGroup.component';

  name: "app.chtype.chtyperelations.chtyperelapprovalgroup",
  url: "/chtyperelapprovalgroup",
  component: ChTypeRelApprovalGroupComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtyperelapprovalgroup',
//   loadComponent: () => import('./chtyperelapprovalgroup.component').then(m => m.ChTypeRelApprovalGroupComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtyperelapprovalgroup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeRelApprovalGroup')]);