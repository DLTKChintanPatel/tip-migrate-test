// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelCorrectiveAction } from "./caTypeRelCorrectiveAction.component";

  name: "app.catype.catyperelations.catyperelcorrectiveaction",
  url: "/catyperelcorrectiveaction",
  component: CaTypeRelCorrectiveAction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelcorrectiveaction',
//   loadComponent: () => import('./catyperelcorrectiveaction.component').then(m => m.CaTypeRelCorrectiveAction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelcorrectiveaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelCorrectiveAction')]);