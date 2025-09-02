// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupTaskPlanTemplate } from './ncTypeSetupTaskPlanTemplate.component';

  name: "app.nctypesetup.nctypesetuptaskplantemplate",
  url: "/taskplantemplate",
  component: NcTypeSetupTaskPlanTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'taskplantemplate',
//   loadComponent: () => import('./nctypesetuptaskplantemplate.component').then(m => m.NcTypeSetupTaskPlanTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/taskplantemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupTaskPlanTemplate')]);