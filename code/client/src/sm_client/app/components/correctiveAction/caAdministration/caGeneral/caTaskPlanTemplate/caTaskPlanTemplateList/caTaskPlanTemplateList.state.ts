// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaTaskPlanTemplateList} from './caTaskPlanTemplateList.component';

  name: "app.cataskplantemplate.cataskplantemplatelist",
  url: "/cataskplantemplatelist",
  component: CaTaskPlanTemplateList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cataskplantemplatelist',
//   loadComponent: () => import('./cataskplantemplatelist.component').then(m => m.CaTaskPlanTemplateList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cataskplantemplatelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTaskPlanTemplateList')]);