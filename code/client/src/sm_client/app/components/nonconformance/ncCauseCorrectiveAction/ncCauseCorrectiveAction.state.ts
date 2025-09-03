// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcCauseCorrectiveActionComponent } from "./ncCauseCorrectiveAction.component";

  name: "app.nonconformance.nccausecorrectiveaction";
  url: "/nccausecorrectiveaction";
  component: NcCauseCorrectiveActionComponent,
  params: {
    "reverse":        false,
    "autoDisplayPopup84": false,
    "stateToReturn":        null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nccausecorrectiveaction',
//   loadComponent: () => import('./nccausecorrectiveaction.component').then(m => m.NcCauseCorrectiveActionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nccausecorrectiveaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NcCauseCorrectiveAction')]);