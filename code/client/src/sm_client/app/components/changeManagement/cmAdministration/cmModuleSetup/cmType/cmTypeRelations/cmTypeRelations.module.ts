import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CmTypeRelApprovalGroupModule } from "./cmTypeRelApprovalGroup/cmTypeRelApprovalGroup.module";
import { CmTypeRelationsComponent } from './cmTypeRelations.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeRelationsState } from ...;
import { CmTypeRelCaTypeModule } from "./cmTypeRelCaType/cmTypeRelCaType.module";
import { CmTypeRelProcessReportModule } from "./cmTypeRelProcessReport/cmTypeRelProcessReport.module";
import { CmTypeRelTaskPlanTemplateModule } from "./cmTypeRelTaskPlanTemplate/cmTypeRelTaskPlanTemplate.module";

@NgModule({
  imports: [
    CmTypeRelApprovalGroupModule,
    CmTypeRelTaskPlanTemplateModule,
    CmTypeRelProcessReportModule,
    CmTypeRelCaTypeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ CmTypeRelationsComponent ],
  
})
class CmTypeRelationsModule { }

export { CmTypeRelationsModule };
