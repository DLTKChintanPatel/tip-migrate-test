import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ChangeManagementFindFormModule } from "../../common/findFormAngular/changeManagementFindForm/changeManagementFindForm.module";
import { ComplaintFindFormModule } from "../../common/findFormAngular/complaintFindForm/complaintFindForm.module";
import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { DmNumberFindFormModule } from "../../common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module";
import { NonconformanceFindFormModule } from "../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { CmProcessingComponent } from "./cmProcessing.component";
import { cmProcessingState } from "./cmProcessing.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttachmentBarModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
    DragDropModule,
        TipQaUiModule,
        DataSegmentFindFormModule,
        TipValidationTypeInfoModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        PartNumberFindFormModule,
        DmNumberFindFormModule,
        NonconformanceFindFormModule,
        CorrectiveActionFindFormModule,
        ComplaintFindFormModule,
        ChangeManagementFindFormModule,
        UIRouterModule.forChild({
          states: [ cmProcessingState ]
        }),
    ],
    declarations: [ CmProcessingComponent ],
    exports: []
})
export class CmProcessingModule {}
