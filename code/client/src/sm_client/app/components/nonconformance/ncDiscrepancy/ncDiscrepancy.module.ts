import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { AlternatePartFindFormModule } from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { BinLocationFindFormModule } from "../../common/findFormAngular/binLocationFindForm/binLocationFindForm.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ManufacturerFindFormModule } from "../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { ModelNumberFindFormModule } from "../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { ProductGroupFindFormModule } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReceiverFindFormModule } from "../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipTwoPaneFormModule } from "../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { NcDiscrepancyComponent } from "./ncDiscrepancy.component";
import { NcDiscrepancyState } from "./ncDiscrepancy.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        DxCheckBoxModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        // AlternatePartFindFormModule,
        // ContractFindFormModule,
        // CustomerFindFormModule,
        // FactoryFindFormModule,
        // LocationFindFormModule,
        // PartNumberFindFormModule,
        // ProductGroupFindFormModule,
        // ProductSubGroupFindFormModule,
        // ProgramFindFormModule,
        // PoNumberFindFormModule,
        // ProcessFindFormModule,
        // ProjectFindFormModule,
        // ReceiverFindFormModule,
        // SupplierFindFormModule,
        // WorkCenterFindFormModule,
        // WorkOrderFindFormModule,
        // DataSegmentFindFormModule,
        // ManufacturerFindFormModule,
        // LoginIdFindFormModule,
        // CommodityFindFormModule,
        // ModelNumberFindFormModule,
        // BinLocationFindFormModule,
        // TipZoomMemoFormModule,
        // TipTwoPaneFormModule,
        UIRouterModule.forChild({
          states: [
            NcDiscrepancyState
          ]
        }),
    ],
    declarations: [
        NcDiscrepancyComponent
    ],
    exports: [
        NcDiscrepancyComponent
    ]
})
export class NcDiscrepancyModule {}