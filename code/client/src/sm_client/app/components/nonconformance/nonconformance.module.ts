import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { NonconformanceRoutingModule } from './nonconformance-routing.module';

import { NcAdministrationModule } from "./ncAdministration/ncAdministration.module";
import { NonconformanceComponent } from "./nonconformance.component";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipEmailReportModule } from "src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipSfeClockModule } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { StepOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { SerialAssignFindFormModule } from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcListModule } from "./ncList/ncList.module";
import { NcIdentificationModule } from "./ncIdentification/ncIdentification.module";
import { NcDiscrepancyModule } from "./ncDiscrepancy/ncDiscrepancy.module";
import { NcDispositionModule } from "./ncDisposition/ncDisposition.module";
import { NcCauseCorrectiveActionModule } from "./ncCauseCorrectiveAction/ncCauseCorrectiveAction.module";
import { NcApprovalsModule } from "./ncApprovals/ncApprovals.module";
import { NcClosureModule } from "./ncClosure/ncClosure.module";
import { NcTaskPlanModule } from "./ncTaskPlan/ncTaskPlan.module";
import { NcSubscriptionModule } from "./nc-subscription/nc-subscription.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipLinkedCaCreationPromptModule } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { NcActionHistoryModule } from "./ncActionHistory/ncActionHistory.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { Popup5WhyModule } from "../5WhyPopup/5WhyPopup.module";
import { TipSfeIncompleteOperationModule } from "src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { TipPopupModule } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module";
import { TipNavigationBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.module";
import { NcTypeListModalModule } from 'src/sm_client/app/components/common/ncTypeListModal/ncTypeListModal.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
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
        NcUworkUflowUholdUstatusUpromptModule,
        Popup5WhyModule,
        TipSfeIncompleteOperationModule,
        TipPopupModule,
        TipNavigationBarModule,
        NcTypeListModalModule,
        // MIGRATION: Import the routing module
        NonconformanceRoutingModule,
        NonconformanceComponent
    ],
})

export class NonconformanceModule {};
