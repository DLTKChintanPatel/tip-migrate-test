// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcTaskPlanTemplateList} from './ncTaskPlanTemplateList.component';

  name: "app.nctaskplantemplate.nctaskplantemplatelist";
  url: "/nctaskplantemplatelist";
  component: NcTaskPlanTemplateList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctaskplantemplatelist',
//   loadComponent: () => import('./nctaskplantemplatelist.component').then(m => m.NcTaskPlanTemplateList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctaskplantemplatelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTaskPlanTemplateList')]);