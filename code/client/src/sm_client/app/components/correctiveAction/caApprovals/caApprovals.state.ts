// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaApprovalsComponent } from "./caApprovals.component";

  name: "app.correctiveaction.caapprovals",
  url: "/caapprovals",
  component: CaApprovalsComponent,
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
//   path: 'caapprovals',
//   loadComponent: () => import('./caapprovals.component').then(m => m.CaApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caapprovals']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('CaApprovals')]);