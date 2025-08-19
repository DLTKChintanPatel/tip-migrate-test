// // LINT_TAG 98B95E9F59D00B20F628E9E3F605EFAEDC2EF53DF1D105873B718CA405F5E8F9
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingComponent } from "./mdManufacturingPlanRouting.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanRoutingState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [MdManufacturingPlanRoutingComponent]
  })

class MdManufacturingPlanRoutingModule { }

export { MdManufacturingPlanRoutingModule };
