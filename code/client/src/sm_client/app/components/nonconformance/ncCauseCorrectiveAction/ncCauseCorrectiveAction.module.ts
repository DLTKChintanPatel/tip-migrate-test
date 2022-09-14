import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
// import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
// import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
// import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { NcCauseCorrectiveActionComponent } from "./ncCauseCorrectiveAction.component";
import { NcCauseCorrectiveActionState } from "./ncCauseCorrectiveAction.state";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        // DxCheckBoxModule,
        TipAttachmentBarModule,
        // DxHtmlEditorModule,
        TipZoomMemoFormModule,
        // PartNumberFindFormModule,
        // CorrectiveActionFindFormModule,
        ReassigneeFindFormModule,
        DataSegmentFindFormModule,
        UIRouterModule.forChild({
          states: [
            NcCauseCorrectiveActionState
          ]
        }),
    ],
    declarations: [
        NcCauseCorrectiveActionComponent
    ],
    exports: [
        NcCauseCorrectiveActionComponent
    ]
})
export class NcCauseCorrectiveActionModule {}