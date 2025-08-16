import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { traceableElementTransactionsQueryState } from './traceableElementTransactionsQuery.state';
import { TraceableElementTransactionsQuery } from './traceableElementTransactionsQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "../../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { LocationFindFormModule } from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { WorkShiftFindFormModule } from "../../../../common/findFormAngular/workShiftFindForm/workShiftFindForm.module";
import { ProjectFindFormModule } from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { WorkCenterFindFormModule } from "../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { FactoryFindFormModule } from "../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { RouteCodeFindFormModule } from "../../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { SupplierFindFormModule } from "../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ReassigneeFindFormModule } from "../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DefectCodeFindFormModule } from "../../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { AssetNumberFindFormModule } from "../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { NonconformanceFindFormModule } from "../../../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        traceableElementTransactionsQueryState
      ]
    }),
    PartNumberFindFormModule,
    WorkOrderFindFormModule,
    OperationFindFormModule,
    LocationFindFormModule,
    WorkShiftFindFormModule,
    ProjectFindFormModule,
    WorkCenterFindFormModule,
    FactoryFindFormModule,
    RouteCodeFindFormModule,
    SupplierFindFormModule,
    ReassigneeFindFormModule,
    DefectCodeFindFormModule,
    AssetNumberFindFormModule,
    NonconformanceFindFormModule,
    TipDateFieldModule,
    DxCheckBoxModule
  ],
  declarations: [TraceableElementTransactionsQuery]
})
class TraceableElementTransactionsQueryModule { }

export { TraceableElementTransactionsQueryModule };
