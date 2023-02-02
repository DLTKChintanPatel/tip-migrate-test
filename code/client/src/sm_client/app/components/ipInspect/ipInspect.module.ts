import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { BrowserModule } from "@angular/platform-browser";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
// import { DxHtmlEditorModule } from "devextreme-angular";
// import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
// import { TipSfeClockModule } from "../common/tipSfeClockAngular/tipSfeClock.module";
// import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
// import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// import { ReassigneeFindFormModule } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
// import { SerialAssignFindFormModule } from "../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { ipInspectState } from "./ipInspect.state";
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
import { NcWorkFlowHoldStatusPromptModule } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipSfeIncompleteOperationModule } from "../common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { ItemMasterControlFindFormModule } from "../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.module";
import { ContractFindFormModule } from "../common/findFormAngular/contractFindForm/contractFindForm.module";
import { IpInspectListModule } from "./ipInspectList/ipInspectList.module";
import { IpInspectIdentModule } from "./ipInspectIdent/ipInspectIdent.module";
import { IpInspectInspectModule } from "./ipInspectInspect/ipInspectInspect.module";
import { TipQaUiModule } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiLabelModule } from "../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        UIRouterModule.forChild({
            states: [
                ipInspectState
            ]
          }),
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
        NcWorkFlowHoldStatusPromptModule,
        TipSfeIncompleteOperationModule,
        TipDownloadFileModule,
        ItemMasterControlFindFormModule,
        IpInspectListModule,
        IpInspectIdentModule,
        IpInspectInspectModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipQaUiLabelModule,
        // TipAuditTrailModule,
        // TipSfeClockModule,
        // DxHtmlEditorModule,
        // ReassigneeFindFormModule,
        // TipInfoDrilldownModule,
        // TipAttachmentBarModule,
        // SerialAssignFindFormModule,
    ],
    declarations: [IpInspectComponent],
})

export class IpInspectModule {};
