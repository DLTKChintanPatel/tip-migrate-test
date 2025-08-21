import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { CaIdentificationComponent } from "./caIdentification.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AlternatePartFindFormModule } from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProductGroupFindFormModule } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcessFindFormModule } from "../../common/findFormAngular/processFindForm/processFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { NonconformanceFindFormModule } from "../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { ComplaintFindFormModule } from "../../common/findFormAngular/complaintFindForm/complaintFindForm.module";
import { AuditFindFormModule } from "../../common/findFormAngular/auditFindForm/auditFindForm.module";
import { ChangeManagementFindFormModule } from "../../common/findFormAngular/changeManagementFindForm/changeManagementFindForm.module";
import { DxTextBoxModule } from "devextreme-angular";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        TipValidationTypeInfoModule,
        AlternatePartFindFormModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        PartNumberFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        ProgramFindFormModule,
        PoNumberFindFormModule,
        ProcessFindFormModule,
        ProjectFindFormModule,
        SupplierFindFormModule,
        WorkCenterFindFormModule,
        WorkOrderFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        LoginIdFindFormModule,
        CommodityFindFormModule,
        CorrectiveActionFindFormModule,
        NonconformanceFindFormModule,
        ComplaintFindFormModule,
        AuditFindFormModule,
        ChangeManagementFindFormModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        CaIdentificationComponent
    ],
    exports: [
        CaIdentificationComponent
    ],
})
export class CaIdentificationModule { }