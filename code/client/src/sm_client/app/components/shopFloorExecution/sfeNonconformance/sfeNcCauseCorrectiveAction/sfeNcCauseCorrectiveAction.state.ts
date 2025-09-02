// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcCauseCorrectiveActionComponent } from "../../../nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfenccausecorrectiveaction',
  url:  '/sfenccausecorrectiveaction',
  component: NcCauseCorrectiveActionComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfenccausecorrectiveaction',
//   loadComponent: () => import('./sfenccausecorrectiveaction.component').then(m => m.NcCauseCorrectiveActionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfenccausecorrectiveaction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcCauseCorrectiveAction')]);