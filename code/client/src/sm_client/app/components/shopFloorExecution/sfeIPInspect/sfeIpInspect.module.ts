import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// 
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipEmailReportModule } from "../../tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { WarehouseFindFormModule } from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { TipTwoPaneFormModule } from "../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { StepOrderFindFormModule } from "../../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipSfeIncompleteOperationModule } from "../../common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { ItemMasterControlFindFormModule } from "../../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiLabelModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipSfeClockModule } from "../../common/tipSfeClockAngular/tipSfeClock.module";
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
