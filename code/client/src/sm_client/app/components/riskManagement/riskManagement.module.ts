import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {RskReportsModule} from "./rskReports/rskReports.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { DataSegmentFindFormModule } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { riskManagementState } from ...;
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RiskManagementComponent } from "./riskManagement.component";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { RskListModule } from "./rsklist/rskList.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { RskProcessingModule } from "./rskProcessing/rskProcessing.module";
import { RskTaskPlanModule } from "./rskTaskPlan/rskTaskPlan.module";
import { RskApprovalsModule } from "./rskApprovals/rskApprovals.module";
import { RskClosureModule } from "./rskClosure/rskClosure.module";
import { RskActionHistoryModule } from "./rskActionHistory/rskActionHistory.module";
import { RskIdentificationModule } from "./rskIdentification/rskIdentification.module";
import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { FormsModule } from "@angular/forms";
import { RskSubscriptionModule } from "./rskSubscription/rsk-subscription.module";
import { RskNotificationTemplateModule } from "./rskAdministration/rskModuleSetup/rskNotificationTemplate/rskNotificationTemplate.module";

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
        RskSubscriptionModule,
        RskNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [RiskManagementComponent],
})

