import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import {CommonModule} from "@angular/common";
import {RskReportsModule} from "./rskReports/rskReports.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RiskManagementComponent } from "./riskManagement.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RskListModule } from "./rsklist/rskList.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { RskProcessingModule } from "./rskProcessing/rskProcessing.module";
import { RskTaskPlanModule } from "./rskTaskPlan/rskTaskPlan.module";
import { RskApprovalsModule } from "./rskApprovals/rskApprovals.module";
import { RskClosureModule } from "./rskClosure/rskClosure.module";
import { RskActionHistoryModule } from "./rskActionHistory/rskActionHistory.module";
import { RskIdentificationModule } from "./rskIdentification/rskIdentification.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { FormsModule } from "@angular/forms";
import { RskUsubscriptionModule } from "./rskSubscription/rsk-subscription.module";
import { RskNotificationTemplateModule } from './rskAdministration/rskModuleSetup/rskNotificationTemplate/rskNotificationTemplate.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        RskReportsModule,
        GridModule,
        TipInfoDrilldownModule,
        TipDownloadFileModule,
        TipAuditTrailModule,
        DataSegmentFindFormModule,
        ReassigneeFindFormModule,
        DxHtmlEditorModule,
        RskListModule,
        RskIdentificationModule,
        RskProcessingModule,
        RskTaskPlanModule,
        RskApprovalsModule,
        RskClosureModule,
        RskActionHistoryModule,
        RskUsubscriptionModule,
        RskNotificationTemplateModule,
        RiskManagementComponent],
})
export class RiskManagementModule { }

