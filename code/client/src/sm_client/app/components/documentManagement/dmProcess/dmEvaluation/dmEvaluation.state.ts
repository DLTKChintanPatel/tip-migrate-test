// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmEvaluationComponent } from "./dmEvaluation.component";

  name: "app.documentmanagement.dmprocess.dmevaluation",
  url: "/dmevaluation",
  component: DmEvaluationComponent;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmevaluation',
//   loadComponent: () => import('./dmevaluation.component').then(m => m.DmEvaluationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmevaluation'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmEvaluation')])