import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { FmeProcessingComponent } from "./fmeProcessing.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ReassigneeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';
import { FmeTaskPlanModule } from "../fmeTaskPlan/fmeTaskPlan.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipZoomMemoFormModule,
        DataSegmentFindFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        TipValidationTypeInfoModule,
        TipAttachmentBarModule,
        ReassigneeFindFormModule,
        FmeTaskPlanModule,
        FmeProcessingComponent
    ],
})
export class FmeProcessingModule {};
