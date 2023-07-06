import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { SerialAssignFindFormModule } from "../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { StepOrderFindFormModule } from "../../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipSfeClockModule } from "../../common/tipSfeClockAngular/tipSfeClock.module";
import { NcSubscriptionModule } from "../../nonconformance/nc-subscription/nc-subscription.module";
import { NcAdministrationModule } from "../../nonconformance/ncAdministration/ncAdministration.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipEmailReportModule } from "../../tipBasicComponents/tip-email-report/tip-email-report.module";
import { NcWorkFlowHoldStatusPromptModule } from "../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipLinkedCaCreationPromptModule } from "../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { SfeNcActionHistoryModule } from "./sfeNcActionHistory/sfeNcActionHistory.module";
import { SfeNcApprovalsModule } from "./sfeNcApprovals/sfeNcApprovals.module";
import { SfeNcCauseCorrectiveActionModule } from "./sfeNcCauseCorrectiveAction/sfeNcCauseCorrectiveAction.module";
import { SfeNcClosureModule } from "./sfeNcClosure/sfeNcClosure.module";
import { SfeNcDiscrepancyModule } from "./sfeNcDiscrepancy/sfeNcDiscrepancy.module";
import { SfeNcDispositionModule } from "./sfeNcDisposition/sfeNcDisposition.module";
import { SfeNcIdentificationModule } from "./sfeNcIdentification/sfeNcIdentification.module";
import { SfeNcListModule } from "./sfeNcList/sfeNcList.module";
import { SfeNcTaskPlanModule } from "./sfeNcTaskPlan/sfeNcTaskPlan.module";
import { sfeNonConformanceState } from "./sfeNonconformance.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        SfeNcTaskPlanModule,
        SfeNcListModule,
        SfeNcIdentificationModule,
        SfeNcDispositionModule,
        SfeNcDiscrepancyModule,
        SfeNcClosureModule,
        SfeNcCauseCorrectiveActionModule,
        SfeNcApprovalsModule,
        SfeNcActionHistoryModule,
        GridModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        TipInfoDrilldownModule,
        StepOrderFindFormModule,
        SerialAssignFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        NcSubscriptionModule,
        PartNumberFindFormModule,
        TipLinkedCaCreationPromptModule,
        NcWorkFlowHoldStatusPromptModule,
        TipSfeClockModule,
        UIRouterModule.forChild({
          states: [
            sfeNonConformanceState
          ]
        }),
    ],
})
export class SfeNonconformanceModule {}