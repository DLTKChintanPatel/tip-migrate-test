// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmSurveyResultsComponent } from "./smSurveyResults.component";

    name: "app.suppliermaster.smsurveyresults";
    url: "/smsurveyresults";
    component: SmSurveyResultsComponent
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'smsurveyresults',
//   loadComponent: () => import('./smsurveyresults.component').then(m => m.SmSurveyResultsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/smsurveyresults']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('smSurveyResults')]);