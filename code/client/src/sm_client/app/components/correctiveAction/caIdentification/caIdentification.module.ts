import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";

import { CaIdentificationComponent } from "./caIdentification.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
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
import { caIdentificationState } from "./caIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    GridModule,
    FormsModule,
    TipAdminUiDrawerModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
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
    UIRouterModule.forChild({
      states: [
        caIdentificationState
      ]
    }),
  ],
  declarations: [
    CaIdentificationComponent
  ],
  exports: [
    CaIdentificationComponent
  ]
})
export class CaIdentificationModule { }