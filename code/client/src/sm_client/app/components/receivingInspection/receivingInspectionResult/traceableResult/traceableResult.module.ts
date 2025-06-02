import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TraceableResultState } from "./traceableResult.state";
import { TraceableResultService } from "./traceableResult.service";
import { TraceableResult } from "./traceableResult.component";
import { TipQaUiLabelModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RITraceabilityModule } from "../../receivingInspectionModals/RITraceability/RITraceability.module";
import { RiAuditTrailModule } from "../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { RiLabelModule } from "../../receivingInspectionModals/riLabel/riLabel.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { RiNcHistoryModule } from "../../receivingInspectionModals/RiNcHistory/RiNcHistory.module";
import { TipUidFormModule } from "../../../common/uidForm/tipUidForm.module";
import { MemoTextFindFormModule } from "../../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { TipValidationTypeInfoModule } from "../../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { SpcPastResultsStandaloneModule } from "../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { SpcPastResultsDetailsModule } from "../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.module";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        TipQaUiLabelModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipAdminUiDrawerModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        RITraceabilityModule,
        RiAuditTrailModule,
        OperationFindFormModule,
        RiLabelModule,
        LocationFindFormModule,
        RiNcHistoryModule,
        TipUidFormModule,
        MemoTextFindFormModule,
        DataSegmentFindFormModule,
        TipValidationTypeInfoModule,
        SpcPastResultsStandaloneModule,
        TipInfoDrilldownModule,
        LinkedNcCreationPromptModule,
        TipZoomMemoFormModule,
        SpcPastResultsDetailsModule,
        CountryCodeFindFormModule,
        UIRouterModule.forChild({
            states: [
                TraceableResultState
            ]
        }),
    ],
    providers: [TraceableResultService],
    declarations: [TraceableResult]
})
class TraceableResultModule { }

export { TraceableResultModule };
