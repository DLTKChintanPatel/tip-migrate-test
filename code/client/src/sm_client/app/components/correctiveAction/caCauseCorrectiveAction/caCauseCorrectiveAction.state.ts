// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaCauseCorrectiveActionComponent } from "./caCauseCorrectiveAction.component";

  name: "app.correctiveaction.cacausecorrectiveaction",
  url: "/cacausecorrectiveaction",
  component: CaCauseCorrectiveActionComponent,
  params: {
    "caTaskPlanSaved":	null,
    "autoDisplayPopup82": false,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cacausecorrectiveaction',
//   loadComponent: () => import('./cacausecorrectiveaction.component').then(m => m.CaCauseCorrectiveActionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cacausecorrectiveaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caCauseCorrectiveAction')]);