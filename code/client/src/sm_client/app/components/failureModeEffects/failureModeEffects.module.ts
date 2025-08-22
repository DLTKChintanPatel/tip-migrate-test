import { FmeActionHistoryModule } from './fmeActionHistory/fmeActionHistory.module';
import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FmeReportsModule } from "./fmeReports/fmeReports.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FailureModeEffectsComponent } from "./failureModeEffects.component";
import { FmeListModule } from "./fmeList/fmeList.module";
import { FmeIdentificationModule } from "./fmeIdentification/fmeIdentification.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { FmeUsubscriptionModule } from "./fmeSubscription/fme-subscription.module";
import { FmeClosureModule } from "./fmeClosure/fmeClosure.module";
import { FmeApprovalsModule } from "./fmeApprovals/fmeApprovals.module";
import { FmeProcessingModule } from "./fmeProcessing/fmeProcessing.module";
import { FmeTaskPlanModule } from './fmeTaskPlan/fmeTaskPlan.module';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
// TODO: Missing module - FmeNotificationTemplateModule not exported from component
// import { FmeNotificationTemplateModule } from './failureModeEffects.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FmeReportsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipInfoDrilldownModule,
        TipAuditTrailModule,
        ReassigneeFindFormModule,
        GridModule,
        TipDownloadFileModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        FmeListModule,
        FmeUsubscriptionModule,
        FmeIdentificationModule,
        FmeClosureModule,
        FmeApprovalsModule,
        FmeProcessingModule,
        FmeActionHistoryModule,
        FmeTaskPlanModule,
        TipAttachmentBarModule
        // TODO: FmeNotificationTemplateModule commented out - module not found
        ,
        FailureModeEffectsComponent
    ],
})

class FailureModeEffectsModule {};
export { FailureModeEffectsModule };
