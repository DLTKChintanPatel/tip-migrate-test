// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaResponsePending } from "./caResponsePending.component";

  name: "app.careports.caresponsepending",
  url: "/caresponsepending",
  component: CaResponsePending,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caresponsepending',
//   loadComponent: () => import('./caresponsepending.component').then(m => m.CaResponsePending),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caresponsepending']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caResponsePending')]);