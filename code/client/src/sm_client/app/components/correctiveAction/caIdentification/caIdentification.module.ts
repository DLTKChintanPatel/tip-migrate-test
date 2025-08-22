import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { CaIdentificationComponent } from "./caIdentification.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AlternatePartFindFormModule } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProductGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { CorrectiveActionFindFormModule } from "src/sm_client/app/components/common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { NonconformanceFindFormModule } from "src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { ComplaintFindFormModule } from "src/sm_client/app/components/common/findFormAngular/complaintFindForm/complaintFindForm.module";
import { AuditFindFormModule } from "src/sm_client/app/components/common/findFormAngular/auditFindForm/auditFindForm.module";
import { ChangeManagementFindFormModule } from "src/sm_client/app/components/common/findFormAngular/changeManagementFindForm/changeManagementFindForm.module";
import { DxTextBoxModule } from "devextreme-angular";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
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