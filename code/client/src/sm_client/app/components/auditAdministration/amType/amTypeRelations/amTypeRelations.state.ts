// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmTypeRelations } from "./amTypeRelations.component";

  name: "app.amtype.amtyperelations",
  url: "/amtyperelations",
  component: AmTypeRelations
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amtyperelations',
//   loadComponent: () => import('./amtyperelations.component').then(m => m.AmTypeRelations),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amtyperelations']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amTypeRelations')]);