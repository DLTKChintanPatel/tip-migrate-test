import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelationsState } from ...;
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
import { CaTypeRelTaskPlanTemplateModule } from "./caTypeRelTaskPlanTemplate/caTypeRelTaskPlanTemplate.module";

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
    CaTypeRelTaskPlanTemplateModule,
    CaTypeRelReportTypeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelations ],
  
})
class CaTypeRelationsModule { }

export { CaTypeRelationsModule };
