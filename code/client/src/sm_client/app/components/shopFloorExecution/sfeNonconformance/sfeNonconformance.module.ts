import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DxHtmlEditorModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { SerialAssignFindFormModule } from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { StepOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { NcSubscriptionModule } from "../../nonconformance/nc-subscription/nc-subscription.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipLinkedCaCreationPromptModule } from "../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { SfeNcActionHistoryModule } from "./sfeNcActionHistory/sfeNcActionHistory.module";
import { SfeNcApprovalsModule } from "./sfeNcApprovals/sfeNcApprovals.module";
import { SfeNcCauseCorrectiveActionModule } from "./sfeNcCauseCorrectiveAction/sfeNcCauseCorrectiveAction.module";
import { SfeNcClosureModule } from "./sfeNcClosure/sfeNcClosure.module";
import { SfeNcDiscrepancyModule } from "./sfeNcDiscrepancy/sfeNcDiscrepancy.module";
import { SfeNcDispositionModule } from "./sfeNcDisposition/sfeNcDisposition.module";
import { SfeNcIdentificationModule } from "./sfeNcIdentification/sfeNcIdentification.module";
import { SfeNcListModule } from "./sfeNcList/sfeNcList.module";
import { SfeNcTaskPlanModule } from "./sfeNcTaskPlan/sfeNcTaskPlan.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        SfeNcTaskPlanModule,
        SfeNcListModule,
        SfeNcIdentificationModule,
        SfeNcDispositionModule,
        SfeNcDiscrepancyModule,
        SfeNcClosureModule,
        SfeNcCauseCorrectiveActionModule,
        SfeNcApprovalsModule,
        SfeNcActionHistoryModule,
        GridModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        TipInfoDrilldownModule,
        StepOrderFindFormModule,
        SerialAssignFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        NcSubscriptionModule,
        PartNumberFindFormModule,
        TipLinkedCaCreationPromptModule,
        NcUworkUflowUholdUstatusUpromptModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    component: SfeNcActionHistoryModule
  }
])
    ]
})
export class SfeNonconformanceModule {}
