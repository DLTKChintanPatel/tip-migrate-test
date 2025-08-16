import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { UIRouterModule } from "@uirouter/angular";
import { NonTraceableResultState } from "./nonTraceableResult.state";
import { NonTraceableResult } from "./nonTraceableResult.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipQaUiLabelModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipValidationTypeInfoModule } from "../../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { RiAuditTrailModule } from "../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { RiNcHistoryModule } from "../../receivingInspectionModals/RiNcHistory/RiNcHistory.module";
import { RIAssociatedSubTierSuppliersListingModule } from "../../receivingInspectionModals/riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.module";
import { RiLabelModule } from "../../receivingInspectionModals/riLabel/riLabel.module";
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { SpcPastResultsStandaloneModule } from "../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.module";
import { SpcPastResultsDetailsModule } from "../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.module";
import { MemoTextFindFormModule } from "../../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
		TipTrimSpaceModule,
    UIRouterModule.forChild({
      states: [
        NonTraceableResultState
      ]
    }),
    GridModule,
    DxCheckBoxModule, 
    TipAttributeDirectivesModule,
    TipAdminUiDrawerModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
    TipQaUiLabelModule,
    TipAttachmentBarModule,
    TipValidationTypeInfoModule,
    LocationFindFormModule,
    TipZoomMemoFormModule,
    DataSegmentFindFormModule,
    TipInfoDrilldownModule,
    RiAuditTrailModule,
    OperationFindFormModule, 
    RiNcHistoryModule,
    RIAssociatedSubTierSuppliersListingModule,
    RiLabelModule,
    SpcPastResultsStandaloneModule,
    LinkedNcCreationPromptModule,
    DxHtmlEditorModule,
    DataSegmentFindFormModule,
    SpcPastResultsDetailsModule,
    MemoTextFindFormModule,
  ],
  
  declarations: [NonTraceableResult]
  
})
class NonTraceableResultModule { }

export { NonTraceableResultModule };
