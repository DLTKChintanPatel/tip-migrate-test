// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqApprovalsComponent } from "./apqApprovals.component";

  name: "app.advproductquality.apqapprovals",
  url: "/apqapprovals",
  component: ApqApprovalsComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqapprovals',
//   loadComponent: () => import('./apqapprovals.component').then(m => m.ApqApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqapprovals']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqApprovals')]);