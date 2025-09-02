// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeActivation } from "./activation.component";

  name: "app.catype.activation",
  url: "/activation",
  component: CaTypeActivation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'activation',
//   loadComponent: () => import('./catypeactivation.component').then(m => m.CaTypeActivation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/activation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeActivation')]);