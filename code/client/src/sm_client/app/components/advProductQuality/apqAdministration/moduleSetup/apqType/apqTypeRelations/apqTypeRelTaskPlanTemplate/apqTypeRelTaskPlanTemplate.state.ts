// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqTypeRelTaskPlanTemplate } from './apqTypeRelTaskPlanTemplate.component';

  name: "app.apqtype.apqtyperelations.apqtypereltaskplantemplate",
  url: "/apqtypereltaskplantemplate",
  component: ApqTypeRelTaskPlanTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtypereltaskplantemplate',
//   loadComponent: () => import('./apqtypereltaskplantemplate.component').then(m => m.ApqTypeRelTaskPlanTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtypereltaskplantemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeRelTaskPlanTemplate')]);