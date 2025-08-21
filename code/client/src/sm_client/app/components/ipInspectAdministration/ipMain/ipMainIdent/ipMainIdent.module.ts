

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommodityFindFormModule } from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { FracasIdentifierFindFormModule } from "../../../common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartCriticalityFindFormModule } from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { PartGroupFindFormModule } from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProcessFindFormModule } from "../../../common/findFormAngular/processFindForm/processFindForm.module";
import { ProductGroupFindFormModule } from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { ProgramFindFormModule } from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAuditTrailModule } from "../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { IpMainIdentComponent } from "./ipMainIdent.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FactoryFindFormModule } from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from '../../../common/findFormAngular/locationFindForm/locationFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxCheckBoxModule,
        ProgramFindFormModule,
        LoginIdFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        FracasIdentifierFindFormModule,
        WorkCenterFindFormModule,
        SupplierFindFormModule,
        PartGroupFindFormModule,
        CustomerFindFormModule,
        ProjectFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        PartCriticalityFindFormModule,
        PartNumberFindFormModule,
        ProcessFindFormModule,
        CommodityFindFormModule,
        ContractFindFormModule,
        TipInfoDrilldownModule,
        TipZoomMemoFormModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipAuditTrailModule,
        LocationFindFormModule,
        FactoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ IpMainIdentComponent ],})

export class IpMainIdentModule {};