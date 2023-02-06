import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { DmDocumentFindFormModule } from "../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module";
import { MfgPlanFindFormModule } from "../common/findFormAngular/mfgPlanFindForm/mfgPlanFindForm.module";
import { ReassigneeFindFormComponent } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipLinkedCaCreationPromptModule } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { ChangeManagementComponent } from "./changeManagement.component";
import { changeManagementState } from "./changeManagement.state";
import { CmActionHistoryModule } from "./cmActionHistory/cmActionHistory.module";
import { CmApprovalsModule } from "./cmApprovals/cmApprovals.module";
import { CmClosureModule } from "./cmClosure/cmClosure.module";
import { CmIdentificationModule } from "./cmIdentification/cmIdentification.module";
import { CmListModule } from "./cmList/cmList.module";
import { CmProcessingModule } from "./cmProcessing/cmProcessing.module";
// import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
// import { CmNotificationTemplateModule } from "./cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
// import { CmProcessReportTypeModule } from "./cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";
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
    // CmEscalationModule,
    // CmProcessReportTypeModule,
    // CmNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        changeManagementState
      ]
    }),
    CmReportsModule,
    CmProcessingModule,
    CmTaskPlanModule,
    CmApprovalsModule,
    CmActionHistoryModule
  ],
  declarations: [ ChangeManagementComponent ],
  entryComponents: []
})
export class ChangeManagementModule { }
