import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TmSurveyFollowUpFreqList } from './tmSurveyFollowUpFreqList.component';
// MIGRATION: GenericCodeMaintenanceListModule import removed - needs proper module path

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSurveyFollowUpFreqList
    ],
})
export class TmSurveyFollowUpFreqListModule {}
