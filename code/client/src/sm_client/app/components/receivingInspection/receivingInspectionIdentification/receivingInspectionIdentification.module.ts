import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { UIRouterModule } from "@uirouter/angular";
import { ReceivingInspectionIdentificationState } from "./receivingInspectionIdentification.state";
import { ReceivingInspectionIdentification } from "./receivingInspectionIdentification.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { PartCriticalityFindFormModule } from "../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { WarehouseFindFormModule } from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProgramFindFormModule } from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { ContractFindFormModule } from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipModelNumberInfoFormModule } from "../../common/tipModelNumberInfoForm/tipModelNumberInfoForm.module";
import { RiAuditTrailModule } from "../receivingInspectionModals/RiAuditTrail/RiAuditTrail.module";
import { ReceivingInspectionCriteriaModule } from "../receivingInspectionCriteria/receivingInspectionCriteria.module";
import { RISerialNumberModule } from "../receivingInspectionModals/RISerialNumber/RISerialNumber.module";
import { RITraceabilityModule } from "../receivingInspectionModals/RITraceability/RITraceability.module";
import { PartGroupFindFormModule } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";


@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ReceivingInspectionIdentificationState
      ]
    }),
    GridModule,
    TipAttributeDirectivesModule,
    TipAdminUiDrawerModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
    TipZoomMemoFormModule,
    TipValidationTypeInfoModule,
    PartGroupFindFormModule,
    DataSegmentFindFormModule,
    PartCriticalityFindFormModule,
    LocationFindFormModule,
    WarehouseFindFormModule,
    ProgramFindFormModule,
    FactoryFindFormModule,
    ContractFindFormModule,
    ProjectFindFormModule,
    TipInfoDrilldownModule, 
    LoginIdFindFormModule, 
    TipModelNumberInfoFormModule,
    RiAuditTrailModule,
    ReceivingInspectionCriteriaModule,
    DataSegmentFindFormModule,
    RISerialNumberModule,
    RITraceabilityModule,
  ],
  
  declarations: [ReceivingInspectionIdentification]
  
})
class ReceivingInspectionIdentificationModule { }

export { ReceivingInspectionIdentificationModule };
