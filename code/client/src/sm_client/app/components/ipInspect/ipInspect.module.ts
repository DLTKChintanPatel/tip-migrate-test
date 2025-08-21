import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IpInspectComponent } from "./ipInspect.component";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PartGroupFindFormModule } from "../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { CommodityFindFormModule } from "../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { FactoryFindFormModule } from "../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "../common/findFormAngular/projectFindForm/projectFindForm.module";
import { WorkOrderFindFormModule } from "../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkCenterFindFormModule } from "../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProgramFindFormModule } from "../common/findFormAngular/programFindForm/programFindForm.module";
import { WarehouseFindFormModule } from "../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { TipTwoPaneFormModule } from "../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { StepOrderFindFormModule } from "../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { TipZoomMemoFormModule } from "../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ProcessFindFormModule } from "../common/findFormAngular/processFindForm/processFindForm.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipSfeIncompleteOperationModule } from "../common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { ItemMasterControlFindFormModule } from "../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.module";
import { ContractFindFormModule } from "../common/findFormAngular/contractFindForm/contractFindForm.module";
import { IpInspectListModule } from "./ipInspectList/ipInspectList.module";
import { IpInspectIdentModule } from "./ipInspectIdent/ipInspectIdent.module";
import { IpInspectInspectModule } from "./ipInspectInspect/ipInspectInspect.module";
import { TipQaUiModule } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiLabelModule } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { IpInspectResultModule } from "./ipInspectResult/ipInspectResult.module";
import { TipSfeClockModule } from "../common/tipSfeClockAngular/tipSfeClock.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { IpTypeFindFormModule } from "../common/findFormAngular/ipTypeFindForm/ipTypeFindForm.module";
import { AlternatePartFindFormModule } from "../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FracasIdentifierFindFormModule } from "../common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import { LoginIdFindFormModule } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartCriticalityFindFormModule } from "../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { ProductGroupFindFormModule } from "../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipNavigationBarModule } from "../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,PartNumberFindFormModule,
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
        IpInspectListModule,
        IpInspectIdentModule,
        IpInspectInspectModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipQaUiLabelModule,
        IpInspectResultModule,
        TipSfeClockModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        PartCriticalityFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        CustomerFindFormModule,
        FracasIdentifierFindFormModule,
        LoginIdFindFormModule,
        AlternatePartFindFormModule,
        TipInfoDrilldownModule,
        IpTypeFindFormModule,
        TipNavigationBarModule
    ],
    declarations: [IpInspectComponent],})

export class IpInspectModule {};
