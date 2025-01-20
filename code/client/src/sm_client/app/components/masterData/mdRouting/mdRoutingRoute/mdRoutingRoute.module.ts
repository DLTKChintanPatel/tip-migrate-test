'use strict';
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MassUpdateWorkOrderModule } from "../mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.module";
import { MdRoutingRouteComponent } from "./mdRoutingRoute.component";
import { mdRoutingRouteState } from "./mdRoutingRoute.state";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      FindFormModule,
      MassUpdateWorkOrderModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
          mdRoutingRouteState
        ]
      }),
    ],
    declarations: [MdRoutingRouteComponent]
  })

class MdRoutingRouteModule { }

export { MdRoutingRouteModule };