import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { AlternatePartFindFormModule } from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ManufacturerFindFormModule } from "../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartCriticalityFindFormModule } from "../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PartFamilyFindFormModule } from "../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WarehouseFindFormModule } from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { RiMaintenanceIdentification } from "./riMaintenanceIdentification.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiAuditTrailModule } from "../../receivingInspection/receivingInspectionModals/RiAuditTrail/RiAuditTrail.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule, TipAttachmentBarModule,
        WarehouseFindFormModule,
        PartNumberFindFormModule,
        PartGroupFindFormModule,
        PartFamilyFindFormModule,
        ManufacturerFindFormModule,
        SupplierFindFormModule,
        CommodityFindFormModule,
        CustomerFindFormModule,
        TipZoomMemoFormModule,
        PoNumberFindFormModule,
        TipInfoDrilldownModule,
        ProgramFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        AlternatePartFindFormModule,
        LoginIdFindFormModule,
        ManufacturerFindFormModule,
        WorkOrderFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        PartCriticalityFindFormModule,
        TipValidationTypeInfoModule,
        TipUiSortableModule,
        TipQaUiModule,
        RiAuditTrailModule,
        RiMaintenanceIdentification
    ],
})
class RiMaintenanceIdentModule { }

export { RiMaintenanceIdentModule };
