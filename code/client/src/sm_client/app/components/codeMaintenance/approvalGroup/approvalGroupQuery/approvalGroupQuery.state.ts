// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApprovalGroupQueryComponent } from "./approvalGroupQuery.component";

  name: "app.approvalgroup.approvalgroupquery",
  url: "/approvalgroupquery",
  component: ApprovalGroupQueryComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'approvalgroupquery',
//   loadComponent: () => import('./approvalgroupquery.component').then(m => m.ApprovalGroupQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/approvalgroupquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('approvalGroupQuery')]);