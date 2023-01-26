import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeRelApprovalGroupModule } from "./cmTypeRelApprovalGroup/cmTypeRelApprovalGroup.module";
import { CmTypeRelationsComponent } from './cmTypeRelations.component';
import { cmTypeRelationsState } from './cmTypeRelations.state';
import { CmTypeRelCaTypeModule } from "./cmTypeRelCaType/cmTypeRelCaType.module";
import { CmTypeRelProcessReportModule } from "./cmTypeRelProcessReport/cmTypeRelProcessReport.module";
import { CmTypeRelTaskPlanTemplateModule } from "./cmTypeRelTaskPlanTemplate/cmTypeRelTaskPlanTemplate.module";

@NgModule({
  imports: [
    CmTypeRelApprovalGroupModule,
    CmTypeRelTaskPlanTemplateModule,
    CmTypeRelProcessReportModule,
    CmTypeRelCaTypeModule,
    UIRouterModule.forChild({
      states: [
        cmTypeRelationsState
      ]
    }),
  ],
  declarations: [ CmTypeRelationsComponent ],
  entryComponents: []
})
class CmTypeRelationsModule { }

export { CmTypeRelationsModule };
