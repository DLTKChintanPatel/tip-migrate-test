import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { FmeProcessingComponent } from "./fmeProcessing.component";
import { fmeProcessingState } from "./fmeProcessing.state";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { FmeTaskPlanModule } from "../fmeTaskPlan/fmeTaskPlan.module";
import { FmeProcessingFailureModeAffectsComponent } from "./fmeProcessingFailureModeAffects/fmeProcessingFailureModeAffects.component";
import { fmeProcessingFailureModeAffectsState } from "./fmeProcessingFailureModeAffects/fmeProcessingFailureModeAffects.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [fmeProcessingState, fmeProcessingFailureModeAffectsState]
        }),
        TipZoomMemoFormModule,
        DataSegmentFindFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        TipValidationTypeInfoModule,
        TipAttachmentBarModule,
        ReassigneeFindFormModule,
        FmeTaskPlanModule
    ],
    declarations: [FmeProcessingComponent, FmeProcessingFailureModeAffectsComponent]
})
export class FmeProcessingModule {};