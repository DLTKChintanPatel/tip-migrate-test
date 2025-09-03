// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTaskPlanTemplateFormView } from "./caTaskPlanTemplateFormView.component";

  name: "app.cataskplantemplate.cataskplantemplateformview";
  url: "/cataskplantemplateformview";
  component: CaTaskPlanTemplateFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cataskplantemplateformview',
//   loadComponent: () => import('./cataskplantemplateformview.component').then(m => m.CaTaskPlanTemplateFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cataskplantemplateformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTaskPlanTemplateFormView')]);