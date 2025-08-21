import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ChTypeRelApprovalGroupModule } from "./chTypeRelApprovalGroup/ChTypeRelApprovalGroup.module";
import { ChTypeRelationsComponent } from "./chTypeRelations.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChTypeRelCaTypeModule } from "./chTypeRelCaType/ChTypeRelCaType.module";
import { ChTypeRelCauseCodeModule } from "./chTypeRelCauseCode/ChTypeRelCauseCode.module";
import { ChTypeRelComplaintCodeModule } from "./chTypeRelComplaintCode/ChTypeRelComplaintCode.module";
import { ChTypeRelProcessReportTypeModule } from "./chTypeRelProcessReportType/ChTypeRelProcessReportType.module";
import { ChTypeRelProductGroupModule } from "./chTypeRelProductGroup/ChTypeRelProductGroup.module";
import { ChTypeRelProductSubgroupModule } from "./chTypeRelProductSubGroup/ChTypeRelProductSubGroup.module";
import { ChTypeRelProgramCodeModule } from "./chTypeRelProgramCode/ChTypeRelProgramCode.module";
import { ChTypeRelSourceCodeModule } from './chTypeRelSourceCode/ChTypeRelSourceCode.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChTypeRelCaTypeModule,
        ChTypeRelCauseCodeModule,
        ChTypeRelSourceCodeModule,
        ChTypeRelComplaintCodeModule,
        ChTypeRelProductGroupModule,
        ChTypeRelProductSubgroupModule,
        ChTypeRelProgramCodeModule,
        ChTypeRelApprovalGroupModule,
        ChTypeRelProcessReportTypeModule],
    declarations: [ChTypeRelationsComponent],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ChTypeRelationsModule {  }
export { ChTypeRelationsModule };