import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeRelationsState } from "./caTypeRelations.state";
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
    UIRouterModule.forChild({
      states: [
        caTypeRelationsState
      ]
    }),
  ],
  declarations: [ CaTypeRelations ],
  entryComponents: []
})
class CaTypeRelationsModule { }

export { CaTypeRelationsModule };
