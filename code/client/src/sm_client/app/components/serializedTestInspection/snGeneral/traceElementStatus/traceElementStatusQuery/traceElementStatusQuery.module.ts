import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { traceElementStatusQueryState } from './traceElementStatusQuery.state';
import { TraceElementStatusQuery } from './traceElementStatusQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "../../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkOrderFindFormModule } from "../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { FactoryFindFormModule } from "../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { WorkCenterFindFormModule } from "../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ReassigneeFindFormModule } from "../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { ProjectFindFormModule } from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { RouteCodeFindFormModule } from "../../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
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
    PartNumberFindFormModule,
    WorkOrderFindFormModule,
    OperationFindFormModule,
    FactoryFindFormModule,
    LocationFindFormModule,
    WorkCenterFindFormModule,
    ReassigneeFindFormModule,
    ProjectFindFormModule,
    RouteCodeFindFormModule,
    FormsModule,
    TipDateFieldModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        traceElementStatusQueryState
      ]
    }),
  ],
  declarations: [TraceElementStatusQuery]
})
class TraceElementStatusQueryModule { }

export { TraceElementStatusQueryModule };
