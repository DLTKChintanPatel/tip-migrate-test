'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingRouteComponent } from "./mdManufacturingPlanRoutingRoute.component";
import { mdManufacturingPlanRoutingRouteState } from "./mdManufacturingPlanRoutingRoute.state";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      //child modules
      UIRouterModule.forChild({
        states: [
          mdManufacturingPlanRoutingRouteState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanRoutingRouteComponent]
  })

class MdManufacturingPlanRoutingRouteModule { }

export { MdManufacturingPlanRoutingRouteModule };

