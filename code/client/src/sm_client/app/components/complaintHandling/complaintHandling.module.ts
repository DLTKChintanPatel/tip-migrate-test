import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ComplaintHandlingRoutingModule } from './complaintHandling-routing.module';
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { StandardTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipLinkedCaCreationPromptModule } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { ChCauseCorrectiveActionModule } from "./chCauseCorrectiveAction/chCauseCorrectiveAction.module";
import { ChIdentificationModule } from "./chIdentification/chIdentification.module";
import { ChListModule } from "./chList/chList.module";
import { ChPersonOrApprovalGroupModule } from "./chPersonOrApprovalGroup/chPersonOrApprovalGroup.module";
import { ChProductComplaintModule } from "./chProductComplaint/chProductComplaint.module";
import { ComplaintHandlingComponent } from "./complaintHandling.component";
// MIGRATION: State file no longer needed - replaced by routing module
// 
// MIGRATION: State import disabled
// import { complaintHandlingState } from [state file];
import { ChClosureModule } from "./chClosure/chClosure.module";
import { ChEvaluationModule } from "./chEvaluation/chEvaluation.module";
import { ChApprovalsModule } from "./chApprovals/chApprovals.module";
import { ChActionHistoryModule } from "./chActionHistory/chActionHistory.module";
import { LinkedNcCreationPromptModule } from "../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { TipSfeClockModule } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.module";
import { Popup5WhyModule } from "../5WhyPopup/5WhyPopup.module";
// TipNavigationBarModule import removed - invalid reference

@NgModule({
    imports: [
        BrowserModule,
        ChPersonOrApprovalGroupModule,
        CommonModule,
        FormsModule,
        DxTextBoxModule,
        TipDownloadFileModule,
        DxHtmlEditorModule,
        GridModule,
        ChListModule,
        TipAttributeDirectivesModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        StandardTextFindFormModule,
        LoginIdFindFormModule,
        TipLinkedCaCreationPromptModule,
        LinkedNcCreationPromptModule,
        ChIdentificationModule,
        ChProductComplaintModule,
        ChCauseCorrectiveActionModule,
        TipAuditTrailModule,
        ChClosureModule,
        ChEvaluationModule,
        ChApprovalsModule,
        ChActionHistoryModule,
        TipSfeClockModule,
        Popup5WhyModule,
        // MIGRATION: Angular Router will be configured separately
        ComplaintHandlingRoutingModule,
        ComplaintHandlingComponent
    ],
})
export class ComplaintHandlingModule {}