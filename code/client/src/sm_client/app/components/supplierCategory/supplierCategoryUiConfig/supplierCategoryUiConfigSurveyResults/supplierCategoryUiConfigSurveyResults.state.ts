// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmCurrentRatingComponent } from "../../../supplierMaster/smCurrentRating/smCurrentRating.component";
import { SmGeneralComponent } from "../../../supplierMaster/smGeneral/smGeneral.component";
import { SmReportSetupComponent } from "../../../supplierMaster/smReportSetup/smReportSetup.component";
import { SmSurveyResultsComponent } from "../../../supplierMaster/smSurveyResults/smSurveyResults.component";

    name: "app.suppliercategory.suppliercategoryuiconfig.surveyresults",
    url: "/surveyresults",
    component: SmSurveyResultsComponent,
  };
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'surveyresults',
//   loadComponent: () => import('./suppliercategoryuiconfigsurveyresults.component').then(m => m.SmSurveyResultsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/surveyresults']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('supplierCategoryUiConfigSurveyResults')]);