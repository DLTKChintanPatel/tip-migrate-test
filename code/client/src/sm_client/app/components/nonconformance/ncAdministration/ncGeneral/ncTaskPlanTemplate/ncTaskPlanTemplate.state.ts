// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTaskPlanTemplate } from "./ncTaskPlanTemplate.component";

  name: "app.nctaskplantemplate",
  url: "/nctaskplantemplate",
  component: NcTaskPlanTemplate,
  abstract: true,
  params:   {
    "accessType": null,
    "module":     null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctaskplantemplate',
//   loadComponent: () => import('./nctaskplantemplate.component').then(m => m.NcTaskPlanTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctaskplantemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTaskPlanTemplate')]);