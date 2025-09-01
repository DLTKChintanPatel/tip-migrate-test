import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// BrowserModule removed - using CommonModule instead
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { CmEscalationModule } from "../changeManagement/cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
import { CmNotificationTemplateModule } from "../changeManagement/cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
import { CmProcessReportTypeModule } from "../changeManagement/cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";
import { DmDocumentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module";
import { MfgPlanFindFormModule } from "src/sm_client/app/components/common/findFormAngular/mfgPlanFindForm/mfgPlanFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipLinkedCaCreationPromptModule } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CmActionHistoryModule } from "./cmActionHistory/cmActionHistory.module";
import { CmApprovalsModule } from "./cmApprovals/cmApprovals.module";
import { CmClosureModule } from "./cmClosure/cmClosure.module";
import { CmIdentificationModule } from "./cmIdentification/cmIdentification.module";
import { CmListModule } from "./cmList/cmList.module";
import { CmProcessingModule } from "./cmProcessing/cmProcessing.module";
import {CmReportsModule} from "./cmReports/cmReports.module";
import { CmSubscriptionModule } from "./cmSubscription/cm-subscription.module";
import { CmTaskPlanModule } from './cmTaskPlan/cmTaskPlan.module';

@NgModule({
    imports: [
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
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./changeManagement.component').then(m => m.CmActionHistoryModule)
  }
]),
        CmReportsModule,
        CmProcessingModule,
        CmTaskPlanModule,
        CmApprovalsModule,
        CmActionHistoryModule,
        ChangeManagementComponent
    ],
})
export class ChangeManagementModule { }
