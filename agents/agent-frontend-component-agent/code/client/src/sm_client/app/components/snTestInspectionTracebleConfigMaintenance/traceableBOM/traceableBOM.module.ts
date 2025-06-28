import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TraceableBOMComponent } from "./traceableBOM.component";
import { traceableBOMState } from "./traceableBOM.state";
import { TraceableBOMLowerRelModule } from "./traceableBOMLowerRel/traceableBOMLowerRel.module";
import { TraceableBOMQueryModule } from "./traceableBOMQuery/traceableBOMQuery.module";
import { TraceableBOMUpperListModule } from "./tracedableBOMUpperList/traceableBOMUpperList.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";





@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        TraceableBOMQueryModule,
        TraceableBOMUpperListModule,
        TraceableBOMLowerRelModule,
        TipAttributeDirectivesModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                traceableBOMState
            ]
        }),
    ],
    declarations: [TraceableBOMComponent]
})

class TraceableBOMModule {};

export { TraceableBOMModule };