import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { CaAdministrationModule } from "./caAdministration/caAdministration.module";
import { CaProcessReportTypeModule } from "./caAdministration/caModuleSetup/caProcessReportType/caProcessReportType.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CorrectiveActionRoutingModule } from './correctiveAction-routing.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CorrectiveActionComponent } from "./correctiveAction.component";
import { CaListModule } from "./caList/caList.module";
import { LoginIdFindFormModule } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CaIdentificationModule } from "./caIdentification/caIdentification.module";
import { CaDiscrepancyModule } from "./caDiscrepancy/caDiscrepancy.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CaCauseCorrectiveActionModule } from "./caCauseCorrectiveAction/caCauseCorrectiveAction.module";
import { CaApprovalsModule } from "./caApprovals/caApprovals.module";
import { CaFollowUpModule } from "./caFollowUp/caFollowUp.module";
import { CaClosureModule } from "./caClosure/caClosure.module";
import { CaActionHistoryModule } from "./caActionHistory/caActionHistory.module";
import { CaTaskPlanModule } from "./caTaskPlan/caTaskPlan.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { Popup5WhyModule } from "../5WhyPopup/5WhyPopup.module";
import { TipPopupModule } from '../tipBasicComponents/tip-popup/tip-popup.module';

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
        CorrectiveActionRoutingModule
    ],
    declarations: [ CorrectiveActionComponent ],})

export class CorrectiveActionModule {};