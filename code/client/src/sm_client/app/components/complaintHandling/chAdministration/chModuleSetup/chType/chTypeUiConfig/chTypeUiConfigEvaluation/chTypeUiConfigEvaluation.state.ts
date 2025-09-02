// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChEvaluationComponent } from "src/sm_client/app/components/complaintHandling/chEvaluation/chEvaluation.component";

  name: "app.chtype.chtypeuiconfig.evaluation",
  url: "/evaluation",
  component: ChEvaluationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'evaluation',
//   loadComponent: () => import('./chtypeuiconfigevaluation.component').then(m => m.ChEvaluationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/evaluation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeUiConfigEvaluation')]);