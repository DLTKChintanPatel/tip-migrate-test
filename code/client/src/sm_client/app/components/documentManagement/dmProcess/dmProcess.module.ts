import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled - converted to Angular Router
// import {dmProcessState} from "./dmProcess.state"
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { ReceiverFindFormModule } from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { AuditFindFormModule } from "src/sm_client/app/components/common/findFormAngular/auditFindForm/auditFindForm.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { DmSubscriptionModule } from "./dm-subscription/dm-subscription.module";
import { DmListModule } from "./dmList/dmList.module";
import { DmEvaluationModule } from "./dmEvaluation/dmEvaluation.module";
import { DmReleasedDocumentModule } from "./dmReleasedDocument/dmReleasedDocument.module";
import { DmTaskPlanModule } from "./dmTaskPlan/dmTaskPlan.module";
import { DmApprovalsModule } from "./dmApprovals/dmApprovals.module";
import { DmReleaseModule } from "./dmRelease/dmRelease.module";
import { DmWhereUsedModule } from "./dmWhereUsed/dmWhereUsed.module";
import { DmActionHistoryModule } from "./dmActionHistory/dmActionHistory.module";
import { TipNavigationBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-nav-bar/tip-nav-bar.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        ReassigneeFindFormModule,
        TipInfoDrilldownModule,
        LoginIdFindFormModule,
        AuditFindFormModule,
        ReceiverFindFormModule,
        PoNumberFindFormModule,
        LocationFindFormModule,
        DxHtmlEditorModule,
        DmSubscriptionModule,
        DmEvaluationModule,
        DmReleasedDocumentModule,
        DmTaskPlanModule,
        DmReleaseModule,
        DmListModule,
        DmApprovalsModule,
        DmWhereUsedModule,
        DmActionHistoryModule,
        TipNavigationBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmProcess.component').then(m => m.dmProcessState),
    children: []
  }
]),
        DmProcessComponent
    ],
})
export class DmProcessModule { }
