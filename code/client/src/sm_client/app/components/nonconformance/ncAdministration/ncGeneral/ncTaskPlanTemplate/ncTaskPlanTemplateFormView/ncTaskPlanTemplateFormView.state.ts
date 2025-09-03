// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTaskPlanTemplateFormView } from "./ncTaskPlanTemplateFormView.component";

  name: "app.nctaskplantemplate.nctaskplantemplateformview";
  url: "/nctaskplantemplateformview";
  component: NcTaskPlanTemplateFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctaskplantemplateformview',
//   loadComponent: () => import('./nctaskplantemplateformview.component').then(m => m.NcTaskPlanTemplateFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctaskplantemplateformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTaskPlanTemplateFormView')]);