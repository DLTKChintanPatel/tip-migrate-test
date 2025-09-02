// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeRelTaskPlanTemplateComponent } from './cmTypeRelTaskPlanTemplate.component';

  name: "app.cmtype.cmtyperelations.cmtypereltaskplantemplate",
  url: "/cmtypereltaskplantemplate",
  component: CmTypeRelTaskPlanTemplateComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypereltaskplantemplate',
//   loadComponent: () => import('./cmtypereltaskplantemplate.component').then(m => m.CmTypeRelTaskPlanTemplateComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypereltaskplantemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeRelTaskPlanTemplate')]);