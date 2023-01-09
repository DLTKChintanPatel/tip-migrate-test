import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { AdvProductQualityComponent } from "./advProductQuality.component";
import { advProductQualityState } from "./advProductQuality.state";
import { ApqIdentificationModule } from "./apqIdentification/apqIdentification.module";
import { ApqListModule } from "./apqList/apqList.module";
import { ApqProcessingModule } from "./apqProcessing/apqProcessing.module";
import { ApqSubscriptionModule } from "./apq-subscription/apq-subscription.module";
import { ApqStatusPresentationModalModule } from "./apqTaskPlan/apq-status-presentation-modal/apq-status-presentation-modal.module";
import { ApqTaskPlanModule } from "./apqTaskPlan/apqTaskPlan.module";
import { ApqClosureModule } from './apqClosure/apqClosure.module';
import { ApqApprovalsModule } from "./apqApprovals/apqApprovals.module";
import { ApqActionHistoryModule } from "./apqActionHistory/apqActionHistory.module";
import { ApqReportsModule } from "./apqReports/apqReports.module";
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
    UIRouterModule.forChild({
      states: [
        advProductQualityState
      ]
    }),
  ],
  declarations: [ AdvProductQualityComponent ],
  entryComponents: []
})
export class AdvProductQualityModule { }
