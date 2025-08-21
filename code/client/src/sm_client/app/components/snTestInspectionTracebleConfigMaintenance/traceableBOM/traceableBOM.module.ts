import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TraceableBOMComponent } from "./traceableBOM.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TraceableBOMComponent],})

class TraceableBOMModule {};

export { TraceableBOMModule };