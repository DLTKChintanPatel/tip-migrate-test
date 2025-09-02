// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTaskPlanTemplate } from "./caTaskPlanTemplate.component";

  name: "app.cataskplantemplate",
  url: "/cataskplantemplate",
  component: CaTaskPlanTemplate,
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
//   path: 'cataskplantemplate',
//   loadComponent: () => import('./cataskplantemplate.component').then(m => m.CaTaskPlanTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cataskplantemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTaskPlanTemplate')]);