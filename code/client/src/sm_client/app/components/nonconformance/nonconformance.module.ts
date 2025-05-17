import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { PerformanceModule } from "../../utils/performance/performance.module";
import { OptimizedEditorModule } from "../../utils/performance/editor/optimized-editor.module";

import { NcAdministrationModule } from "./ncAdministration/ncAdministration.module";
import { NonconformanceComponent } from "./nonconformance.component";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipSfeClockModule } from "../common/tipSfeClockAngular/tipSfeClock.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { FormsModule } from "@angular/forms";
import { nonconformanceState } from "./nonconformance.state";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { StepOrderFindFormModule } from "../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { SerialAssignFindFormModule } from "../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcListModule } from "./ncList/ncList.module";
import { NcIdentificationModule } from "./ncIdentification/ncIdentification.module";
import { NcDiscrepancyModule } from "./ncDiscrepancy/ncDiscrepancy.module";
import { NcDispositionModule } from "./ncDisposition/ncDisposition.module";
import { NcCauseCorrectiveActionModule } from "./ncCauseCorrectiveAction/ncCauseCorrectiveAction.module";
import { BrowserModule } from "@angular/platform-browser";
import { NcApprovalsModule } from "./ncApprovals/ncApprovals.module";
import { NcClosureModule } from "./ncClosure/ncClosure.module";
import { NcTaskPlanModule } from "./ncTaskPlan/ncTaskPlan.module";
import { NcSubscriptionModule } from "./nc-subscription/nc-subscription.module";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipLinkedCaCreationPromptModule } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { NcActionHistoryModule } from "./ncActionHistory/ncActionHistory.module";
import { NcWorkFlowHoldStatusPromptModule } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { Popup5WhyModule } from "../5WhyPopup/5WhyPopup.module";
import { TipSfeIncompleteOperationModule } from "../common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { TipPopupModule } from "../tipBasicComponents/tip-popup/tip-popup.module";
import { TipNavigationBarModule } from "../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";
import { NcTypeListModalModule } from "../common/ncTypeListModal/ncTypeListModal.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        BrowserModule,
        // Import performance optimization tools (using forFeature to ensure singleton services)
        PerformanceModule.forFeature(),
        // Import optimized editor module for enhanced HTML editor performance
        OptimizedEditorModule.forFeature(),
        TipAuditTrailModule,
        NcAdministrationModule,
        TipDownloadFileModule,
        TipEmailReportModule,
        TipSfeClockModule,
        GridModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        TipInfoDrilldownModule,
        StepOrderFindFormModule,
        SerialAssignFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        NcListModule,
        NcIdentificationModule,
        NcDiscrepancyModule,
        NcCauseCorrectiveActionModule,
        NcDispositionModule,
        NcApprovalsModule,
        NcClosureModule,
        NcTaskPlanModule,
        NcSubscriptionModule,
        PartNumberFindFormModule,
        TipLinkedCaCreationPromptModule,
        NcActionHistoryModule,
        NcWorkFlowHoldStatusPromptModule,
        Popup5WhyModule,
        TipSfeIncompleteOperationModule,
        TipPopupModule,
        TipNavigationBarModule,
        NcTypeListModalModule,
        UIRouterModule.forChild({
            states: [
                nonconformanceState
            ]
          }),
    ],
    declarations: [NonconformanceComponent],
})

export class NonconformanceModule {};
