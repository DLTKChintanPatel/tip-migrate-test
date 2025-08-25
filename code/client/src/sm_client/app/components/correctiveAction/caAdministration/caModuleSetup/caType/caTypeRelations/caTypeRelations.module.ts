import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaTypeRelations } from "./caTypeRelations.component";
import { CaTypeRelApprovalGroupModule } from "./caTypeRelApprovalGroup/caTypeRelApprovalGroup.module";
import { CaTypeRelCategoryCodeModule } from "./caTypeRelCategoryCode/caTypeRelCategoryCode.module";
import { CaTypeRelCauseCodeModule } from "./caTypeRelCauseCode/caTypeRelCauseCode.module";
import { CaTypeRelCorrectiveActionModule } from "./caTypeRelCorrectiveAction/caTypeRelCorrectiveAction.module";
import { CaTypeRelDefectLocationModule } from "./caTypeRelDefectLocation/caTypeRelDefectLocation.module";
import { CaTypeRelFactoryCodeModule } from "./caTypeRelFactoryCode/caTypeRelFactoryCode.module";
import { CaTypeRelProcessCodeModule } from "./caTypeRelProcessCode/caTypeRelProcessCode.module";
import { CaTypeRelReportTypeModule } from "./caTypeRelReportType/caTypeRelReportType.module";
import { CaTypeRelStandardTextModule } from "./caTypeRelStandardText/caTypeRelStandardText.module";
// CaTypeRelTaskPlanTemplateModule import removed - was bogus empty class from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        CaTypeRelApprovalGroupModule,
        CaTypeRelCategoryCodeModule,
        CaTypeRelCauseCodeModule,
        CaTypeRelCorrectiveActionModule,
        CaTypeRelDefectLocationModule,
        CaTypeRelFactoryCodeModule,
        CaTypeRelProcessCodeModule,
        CaTypeRelStandardTextModule,
        // CaTypeRelTaskPlanTemplateModule removed - was bogus empty class, not real NgModule
        CaTypeRelReportTypeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        CaTypeRelations
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CaTypeRelationsModule { }

export { CaTypeRelationsModule };
