import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { DevExtremeModule, DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { CopyMultiNcFormComponent } from "./copyMultiNcForm.component";
import { LoginIdFindFormModule } from "../findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartNumberFindFormModule } from "../findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FactoryFindFormModule } from "../findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "../findFormAngular/projectFindForm/projectFindForm.module";
import { WorkOrderFindFormModule } from "../findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "../findFormAngular/operationFindForm/operationFindForm.module";
import { WorkCenterFindFormModule } from "../findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProgramFindFormModule } from "../findFormAngular/programFindForm/programFindForm.module";
import { ContractFindFormModule } from "../findFormAngular/contractFindForm/contractFindForm.module";
import { ReceiverFindFormModule } from "../findFormAngular/receiverFindForm/receiverFindForm.module";
import { SupplierFindFormModule } from "../findFormAngular/supplierFindForm/supplierFindForm.module";
import { CommodityFindFormModule } from "../findFormAngular/commodityFindForm/commodityFindForm.module";
import { CustomerFindFormModule } from "../findFormAngular/customerFindForm/customerFindForm.module";
import { ManufacturerFindFormModule } from "../findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartCriticalityFindFormModule } from "../findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PoNumberFindFormModule } from "../findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcessFindFormModule } from "../findFormAngular/processFindForm/processFindForm.module";
import { BinLocationFindFormModule } from "../findFormAngular/binLocationFindForm/binLocationFindForm.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        GridModule,
        DevExtremeModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        ProjectFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        WorkCenterFindFormModule,
        ProgramFindFormModule,
        ContractFindFormModule,
        ReceiverFindFormModule,
        SupplierFindFormModule,
        CommodityFindFormModule,
        CustomerFindFormModule,
        ManufacturerFindFormModule,
        PartCriticalityFindFormModule,
        PoNumberFindFormModule,
        ProcessFindFormModule,
        BinLocationFindFormModule
    ],
    declarations: [
        CopyMultiNcFormComponent
    ],
    exports: [
        CopyMultiNcFormComponent
    ]
})
class CopyMultiNcFormModule { }

export { CopyMultiNcFormModule };
