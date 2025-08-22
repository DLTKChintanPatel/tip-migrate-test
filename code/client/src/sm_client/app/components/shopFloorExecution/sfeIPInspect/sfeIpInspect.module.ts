import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// 
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipEmailReportModule } from "src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PartGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { WarehouseFindFormModule } from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { TipTwoPaneFormModule } from "src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.module";
import { StepOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipSfeIncompleteOperationModule } from "src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { ItemMasterControlFindFormModule } from "src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiLabelModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipSfeClockModule } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SfeIpInspectIdentModule } from "./sfeIPInspectIdent/sfeIpInspect.module";
import { SfeIpInspectInspectModule } from "./sfeIPInspectInspect/sfeIpInspectInspect.module";
import { SfeIpInspectListModule } from "./sfeIPInspectList/sfeIpInspectList.module";
import { SfeIpInspectResultModule } from './sfeIPInspectResult/sfeIpInspectResult.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        PartNumberFindFormModule,
        PartGroupFindFormModule,
        CommodityFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        ProjectFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        WorkCenterFindFormModule,
        ProgramFindFormModule,
        WarehouseFindFormModule,
        ContractFindFormModule,
        TipTwoPaneFormModule,
        StepOrderFindFormModule,
        TipZoomMemoFormModule,
        ProcessFindFormModule,
        TipEmailReportModule,
        NcUworkUflowUholdUstatusUpromptModule,
        TipSfeIncompleteOperationModule,
        TipDownloadFileModule,
        ItemMasterControlFindFormModule,
        SfeIpInspectListModule,
        SfeIpInspectIdentModule,
        SfeIpInspectInspectModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipQaUiLabelModule,
        SfeIpInspectResultModule,
        TipSfeClockModule,
        TipAttributeDirectivesModule
    ],
})

export class SfeIpInspectModule {};
