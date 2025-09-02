// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTaskPlanComponent } from "../../../nonconformance/ncTaskPlan/ncTaskPlan.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfenctaskplan',
  url:  '/sfenctaskplan',
  component: NcTaskPlanComponent,
  params: {
    "currentLetter":    null,
    "fromState":        null,
    "lineNumber":       null,
    "recordIsViewOnly": null,
    "currentNumber":    null,
    "currentDisp":      null,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfenctaskplan',
//   loadComponent: () => import('./sfenctaskplan.component').then(m => m.NcTaskPlanComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfenctaskplan']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcTaskPlan')]);