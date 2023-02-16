// // LINT_TAG 42DC11EBD9553CAF62798006CD58FDA2A3C5EADE0AF6819B0F448BC8BA44EA5C
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingOpStepComponent } from "./mdManufacturingPlanRoutingOpStep.component";
import { mdManufacturingPlanRoutingOpStepState } from "./mdManufacturingPlanRoutingOpStep.state";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { DepartmentFindFormModule } from "../../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { WorkCenterFindFormModule } from "../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { OperationFindFormModule } from "../../../../common/findFormAngular/operationFindForm/operationFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      DepartmentFindFormModule,
      WorkCenterFindFormModule,
      OperationFindFormModule,
      //child modules
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanRoutingOpStepState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanRoutingOpStepComponent]
  })

class MdManufacturingPlanRoutingOpStepModule { }

export { MdManufacturingPlanRoutingOpStepModule };

