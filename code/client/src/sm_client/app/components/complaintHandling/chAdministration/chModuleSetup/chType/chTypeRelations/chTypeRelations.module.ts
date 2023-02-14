import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ChTypeRelApprovalGroupModule } from "./chTypeRelApprovalGroup/ChTypeRelApprovalGroup.module";
import { ChTypeRelationsComponent } from "./chTypeRelations.component";
import { chTypeRelationsState } from "./chTypeRelations.state";
import { ChTypeRelCaTypeModule } from "./chTypeRelCaType/ChTypeRelCaType.module";
import { ChTypeRelCauseCodeModule } from "./chTypeRelCauseCode/ChTypeRelCauseCode.module";
import { ChTypeRelComplaintCodeModule } from "./chTypeRelComplaintCode/ChTypeRelComplaintCode.module";
import { ChTypeRelProcessReportTypeModule } from "./chTypeRelProcessReportType/ChTypeRelProcessReportType.module";
import { ChTypeRelProductGroupModule } from "./chTypeRelProductGroup/ChTypeRelProductGroup.module";
import { ChTypeRelProductSubgroupModule } from "./chTypeRelProductSubGroup/ChTypeRelProductSubGroup.module";
import { ChTypeRelProgramCodeModule } from "./chTypeRelProgramCode/ChTypeRelProgramCode.module";
import { ChTypeRelSourceCodeModule } from "./chTypeRelSourceCode/ChTypeRelSourceCode.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                chTypeRelationsState
            ],
        }),
        ChTypeRelCaTypeModule,
        ChTypeRelCauseCodeModule,
        ChTypeRelSourceCodeModule,
        ChTypeRelComplaintCodeModule,
        ChTypeRelProductGroupModule,
        ChTypeRelProductSubgroupModule,
        ChTypeRelProgramCodeModule,
        ChTypeRelApprovalGroupModule,
        ChTypeRelProcessReportTypeModule,
    ],
    declarations: [ChTypeRelationsComponent]
})

class ChTypeRelationsModule {  }
export { ChTypeRelationsModule };