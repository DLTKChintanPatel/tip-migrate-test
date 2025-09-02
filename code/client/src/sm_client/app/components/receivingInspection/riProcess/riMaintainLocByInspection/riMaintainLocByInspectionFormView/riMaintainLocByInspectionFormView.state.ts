// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMaintainLocByInspectionFormView} from './riMaintainLocByInspectionFormView.component';

  name: "app.rimaintainlocbyinspection.rimaintainlocbyinspectionformview",
  url: "/rimaintainlocbyinspectionformview",
  component: RiMaintainLocByInspectionFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintainlocbyinspectionformview',
//   loadComponent: () => import('./rimaintainlocbyinspectionformview.component').then(m => m.RiMaintainLocByInspectionFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintainlocbyinspectionformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMaintainLocByInspectionFormView')]);