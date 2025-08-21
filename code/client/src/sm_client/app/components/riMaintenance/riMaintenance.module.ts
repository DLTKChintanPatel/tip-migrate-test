import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { PartFamilyFindFormModule } from "../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WarehouseFindFormModule } from "../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";

import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

import { RiMaintenanceComponent } from "./riMaintenance.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiMaintenanceListModule } from "./riMaintenanceList/riMaintenanceList.module";
import { SupplierFindFormModule } from "../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ManufacturerFindFormModule } from "../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { CommodityFindFormComponent } from "../common/findFormAngular/commodityFindForm/commodityFindForm.component";

import { PartGroupFindFormModule } from "../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { CommodityFindFormModule } from "../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";
import { RiMaintenanceIdentModule } from "./riMaintenanceIdentification/riMaintenanceIdentification.module";
import { RiMaintenanceDateDetailModule } from "./riMaintenanceDateDetail/riMaintenanceDateDetail.module";
import { RiMaintenanceClauseCodeModule } from "./riMaintenanceClauseCode/riMaintenanceClauseCode.module";
import { ReceivingInspectionTraceableCodesModule } from "./riMaintenanceTraceableCodes/riMaintenanceTraceableCodes.module";
import { SourceCreateModule } from "../sourceInspection/sourceCreate/sourceCreate.module";
//import { CustomerFindFormModule } from './riMaintenance.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RiMaintenanceListModule, RiMaintenanceIdentModule,
        RiMaintenanceDateDetailModule,
        RiMaintenanceClauseCodeModule,
        ReceivingInspectionTraceableCodesModule,
        GridModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        WarehouseFindFormModule,
        PartNumberFindFormModule,
        PartGroupFindFormModule,
        PartFamilyFindFormModule,
        ManufacturerFindFormModule,
        SupplierFindFormModule,
        CommodityFindFormModule,
        CustomerFindFormModule,
        SourceCreateModule,
        RiMaintenanceComponent
    ],
})
class RiMaintenanceModule { }

export { RiMaintenanceModule };
