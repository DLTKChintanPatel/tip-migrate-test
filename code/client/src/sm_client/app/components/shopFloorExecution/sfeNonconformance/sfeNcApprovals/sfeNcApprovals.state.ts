// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcApprovalsComponent } from "../../../nonconformance/ncApprovals/ncApprovals.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfencapprovals',
  url:  '/sfencapprovals',
  component: NcApprovalsComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfencapprovals',
//   loadComponent: () => import('./sfencapprovals.component').then(m => m.NcApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfencapprovals']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcApprovals')]);