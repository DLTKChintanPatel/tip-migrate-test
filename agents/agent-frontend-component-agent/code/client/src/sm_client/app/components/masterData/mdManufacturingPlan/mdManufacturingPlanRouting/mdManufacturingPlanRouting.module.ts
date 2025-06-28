// // LINT_TAG 98B95E9F59D00B20F628E9E3F605EFAEDC2EF53DF1D105873B718CA405F5E8F9
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingComponent } from "./mdManufacturingPlanRouting.component";
import { mdManufacturingPlanRoutingState } from "./mdManufacturingPlanRouting.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { MdManufacturingPlanRoutingRouteModule } from "./mdManufacturingPlanRoutingRoute/mdManufacturingPlanRoutingRoute.module";
import { MdManufacturingPlanRoutingOpStepModule } from "./mdManufacturingPlanRoutingOpStep/mdManufacturingPlanRoutingOpStep.module";
import { MassUpdateWorkOrderModule } from "../../mdRouting/mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      OperationFindFormModule,
      RouteCodeFindFormModule,
      //child modules
      MdManufacturingPlanRoutingRouteModule,
      MdManufacturingPlanRoutingOpStepModule,
      MassUpdateWorkOrderModule,
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanRoutingState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanRoutingComponent]
  })

class MdManufacturingPlanRoutingModule { }

export { MdManufacturingPlanRoutingModule };
