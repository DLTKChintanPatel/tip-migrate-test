// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SnParamsComments } from "./snParamsComments.component";

  name: "app.snparams.snparamscomments",
  url: "/snparamscomments",
  component: SnParamsComments,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snparamscomments',
//   loadComponent: () => import('./snparamscomments.component').then(m => m.SnParamsComments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snparamscomments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snParamsComments')]);