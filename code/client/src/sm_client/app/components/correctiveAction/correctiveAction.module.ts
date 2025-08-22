import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { CaAdministrationModule } from "./caAdministration/caAdministration.module";
import { CaProcessReportTypeModule } from "./caAdministration/caModuleSetup/caProcessReportType/caProcessReportType.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CorrectiveActionRoutingModule } from './correctiveAction-routing.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CorrectiveActionComponent } from "./correctiveAction.component";
import { CaListModule } from "./caList/caList.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CaIdentificationModule } from "./caIdentification/caIdentification.module";
import { CaDiscrepancyModule } from "./caDiscrepancy/caDiscrepancy.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CaCauseCorrectiveActionModule } from "./caCauseCorrectiveAction/caCauseCorrectiveAction.module";
import { CaApprovalsModule } from "./caApprovals/caApprovals.module";
import { CaFollowUpModule } from "./caFollowUp/caFollowUp.module";
import { CaClosureModule } from "./caClosure/caClosure.module";
import { CaActionHistoryModule } from "./caActionHistory/caActionHistory.module";
import { CaTaskPlanModule } from "./caTaskPlan/caTaskPlan.module";
import { TipEmailReportModule } from "src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.module";
import { Popup5WhyModule } from "../5WhyPopup/5WhyPopup.module";
import { TipPopupModule } from 'src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        GridModule,
        TipAuditTrailModule,
        TipDownloadFileModule,
        TipEmailReportModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        LoginIdFindFormModule,
        DxTextBoxModule,
        CaAdministrationModule,
        CaProcessReportTypeModule,
        CaListModule,
        CaIdentificationModule,
        CaDiscrepancyModule,
        CaCauseCorrectiveActionModule,
        CaApprovalsModule,
        CaFollowUpModule,
        CaClosureModule,
        CaActionHistoryModule,
        CaTaskPlanModule,
        Popup5WhyModule,
        TipPopupModule,
        // MIGRATION: Import the routing module
        CorrectiveActionRoutingModule,
        CorrectiveActionComponent
    ],
})

export class CorrectiveActionModule {};