import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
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
import { CustomerFindFormModule } from "../findFormAngular/customerFindForm/customerFindForm.module";
import { ManufacturerFindFormModule } from "../findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartCriticalityFindFormModule } from "../findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PoNumberFindFormModule } from "../findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { BinLocationFindFormModule } from "../findFormAngular/binLocationFindForm/binLocationFindForm.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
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
        CustomerFindFormModule,
        ManufacturerFindFormModule,
        PartCriticalityFindFormModule,
        PoNumberFindFormModule,
        BinLocationFindFormModule,
        TipDateFieldModule,
        CopyMultiNcFormComponent
    ],
    exports: [
        CopyMultiNcFormComponent
    ],
})
class CopyMultiNcFormModule { }

export { CopyMultiNcFormModule };
