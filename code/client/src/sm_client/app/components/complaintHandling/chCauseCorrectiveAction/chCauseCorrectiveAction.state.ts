// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChCauseCorrectiveActionComponent } from "./chCauseCorrectiveAction.component";

  name: "app.complainthandling.chcausecorrectiveaction",
  url: "/chcausecorrectiveaction",
  component: ChCauseCorrectiveActionComponent,
  params: {
    "autoDisplayPopup83": false,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chcausecorrectiveaction',
//   loadComponent: () => import('./chcausecorrectiveaction.component').then(m => m.ChCauseCorrectiveActionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chcausecorrectiveaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chCauseCorrectiveAction')]);