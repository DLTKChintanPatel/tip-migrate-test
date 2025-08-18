import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { CmEscalationModule } from "../changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
import { CmNotificationTemplateModule } from "../changeManagement/cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
import { CmProcessReportTypeModule } from "../changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";
import { DmDocumentFindFormModule } from "../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module";
import { MfgPlanFindFormModule } from "../common/findFormAngular/mfgPlanFindForm/mfgPlanFindForm.module";
import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipLinkedCaCreationPromptModule } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { ChangeManagementComponent } from "./changeManagement.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { changeManagementState } from ...;
import { CmActionHistoryModule } from "./cmActionHistory/cmActionHistory.module";
import { CmApprovalsModule } from "./cmApprovals/cmApprovals.module";
import { CmClosureModule } from "./cmClosure/cmClosure.module";
import { CmIdentificationModule } from "./cmIdentification/cmIdentification.module";
import { CmListModule } from "./cmList/cmList.module";
import { CmProcessingModule } from "./cmProcessing/cmProcessing.module";
import {CmReportsModule} from "./cmReports/cmReports.module";
import { CmSubscriptionModule } from "./cmSubscription/cm-subscription.module";
import { CmTaskPlanModule } from "./cmTaskPlan/cmTaskPlan.module";

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    GridModule,
    DmDocumentFindFormModule,
    MfgPlanFindFormModule,
    CmListModule,
    CmIdentificationModule,
    CmClosureModule,
    TipAuditTrailModule,
    TipDownloadFileModule,
    DxHtmlEditorModule,
    TipInfoDrilldownModule,
    ReassigneeFindFormModule,
    TipAttachmentBarModule,
    TipLinkedCaCreationPromptModule,
    CmSubscriptionModule,
    CmEscalationModule,
    CmProcessReportTypeModule,
    CmNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    CmReportsModule,
    CmProcessingModule,
    CmTaskPlanModule,
    CmApprovalsModule,
    CmActionHistoryModule
  ],
  declarations: [ ChangeManagementComponent ],
  
})
export class ChangeManagementModule { }
