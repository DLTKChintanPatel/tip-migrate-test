// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChListing } from "./chListing.component";

  name: "app.chreports.chlisting",
  url: "/chlisting",
  component: ChListing,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chlisting',
//   loadComponent: () => import('./chlisting.component').then(m => m.ChListing),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chlisting']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chListing')]);