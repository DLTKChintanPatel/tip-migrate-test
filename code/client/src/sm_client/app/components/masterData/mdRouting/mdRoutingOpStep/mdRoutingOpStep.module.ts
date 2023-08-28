// LINT_TAG A586BFDA8225E6A3DC46769906469E9494E8A4E594DD22769B1F8C5761A649A2
'use strict';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkCenterFindFormModule } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MassUpdateWorkOrderModule } from "./massUpdateWorkOrder/massUpdateWorkOrder.module";
import { MdRoutingOpStepComponent } from "./mdRoutingOpStep.component";
import { mdRoutingOpStepState } from "./mdRoutingOpStep.state";
import { DevExtremeModule } from "devextreme-angular";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      DevExtremeModule,
      MassUpdateWorkOrderModule,
      OperationFindFormModule,
      WorkCenterFindFormModule,
      DepartmentFindFormModule,
      UIRouterModule.forChild({
        states: [
            mdRoutingOpStepState
        ]
      }),
    ],
    declarations: [MdRoutingOpStepComponent]
  })

class MdRoutingOpStepModule { }

export { MdRoutingOpStepModule };