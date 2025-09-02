// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SourceNcCriteriaSelectComponent } from "./sourceNcCriteriaSelect.component";

  name: "app.sourceinspection.sourcenccriteriaselect",
  url: "/sourcenccriteriaselect",
  component: SourceNcCriteriaSelectComponent,
  params: { data: null },     
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sourcenccriteriaselect',
//   loadComponent: () => import('./sourcenccriteriaselect.component').then(m => m.SourceNcCriteriaSelectComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sourcenccriteriaselect']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sourceNcCriteriaSelect')]);