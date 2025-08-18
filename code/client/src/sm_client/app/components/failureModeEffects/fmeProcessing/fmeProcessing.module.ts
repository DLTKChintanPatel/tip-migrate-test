import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { FmeProcessingComponent } from "./fmeProcessing.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeProcessingState } from ...;
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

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
        ReassigneeFindFormModule
    ],
    declarations: [FmeProcessingComponent]
})
