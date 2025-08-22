import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { AdvProductQualityComponent } from "./advProductQuality.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqIdentificationModule } from "./apqIdentification/apqIdentification.module";
import { ApqListModule } from "./apqList/apqList.module";
import { ApqProcessingModule } from "./apqProcessing/apqProcessing.module";
import { ApqSubscriptionModule } from "./apq-subscription/apq-subscription.module";
import { ApqStatusPresentationModalModule } from "./apqTaskPlan/apq-status-presentation-modal/apq-status-presentation-modal.module";
import { ApqTaskPlanModule } from "./apqTaskPlan/apqTaskPlan.module";
import { ApqClosureModule } from './apqClosure/apqClosure.module';
import { ApqApprovalsModule } from "./apqApprovals/apqApprovals.module";
import { ApqActionHistoryModule } from "./apqActionHistory/apqActionHistory.module";
import { ApqReportsModule } from './apqReports/apqReports.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        GridModule,
        TipAuditTrailModule,
        TipDownloadFileModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        ApqSubscriptionModule,
        ApqListModule,
        ApqIdentificationModule,
        ApqProcessingModule,
        ApqTaskPlanModule,
        ApqClosureModule,
        ApqApprovalsModule,
        ApqActionHistoryModule,
        ApqStatusPresentationModalModule,
        ApqReportsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AdvProductQualityComponent
    ],
})
export class AdvProductQualityModule { }
