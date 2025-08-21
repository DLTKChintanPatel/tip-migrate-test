import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CmTypeRelApprovalGroupModule } from "./cmTypeRelApprovalGroup/cmTypeRelApprovalGroup.module";
import { CmTypeRelationsComponent } from './cmTypeRelations.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CmTypeRelCaTypeModule } from "./cmTypeRelCaType/cmTypeRelCaType.module";
import { CmTypeRelProcessReportModule } from "./cmTypeRelProcessReport/cmTypeRelProcessReport.module";
import { CmTypeRelTaskPlanTemplateModule } from './cmTypeRelTaskPlanTemplate/cmTypeRelTaskPlanTemplate.module';

@NgModule({
    imports: [
        CmTypeRelApprovalGroupModule,
        CmTypeRelTaskPlanTemplateModule,
        CmTypeRelProcessReportModule,
        CmTypeRelCaTypeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CmTypeRelationsComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CmTypeRelationsModule { }

export { CmTypeRelationsModule };
