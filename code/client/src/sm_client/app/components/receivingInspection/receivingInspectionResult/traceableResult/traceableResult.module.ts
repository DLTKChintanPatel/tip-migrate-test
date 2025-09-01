import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TraceableResult } from "./traceableResult.component";
import { TipQaUiLabelModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RITraceabilityModule } from "../../receivingInspectionModals/RITraceability/RITraceability.module";
import { RiAuditTrailModule } from "../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { RiLabelModule } from "../../receivingInspectionModals/riLabel/riLabel.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { RiNcHistoryModule } from "../../receivingInspectionModals/RiNcHistory/RiNcHistory.module";
import { TipUidFormModule } from "src/sm_client/app/components/common/uidForm/tipUidForm.module";
import { MemoTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { SpcPastResultsStandaloneModule } from "../../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
// import { SpcPastResultsDetailsModule } from './traceableResult.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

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
        // SpcPastResultsDetailsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./traceableResultService').then(m => m.TraceableResult)
  }
]),
        TraceableResult
    ],
    providers: [TraceableResultService],
})
class TraceableResultModule { }

export { TraceableResultModule };
