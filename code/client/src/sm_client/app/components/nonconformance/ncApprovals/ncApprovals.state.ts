// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcApprovalsComponent } from "./ncApprovals.component";

  name: "app.nonconformance.ncapprovals",
  url: "/ncapprovals",
  component: NcApprovalsComponent;
  params: {
    "canAutoProcess": null,
    "reverse":        false
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncapprovals',
//   loadComponent: () => import('./ncapprovals.component').then(m => m.NcApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncapprovals']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NcApprovals')]);