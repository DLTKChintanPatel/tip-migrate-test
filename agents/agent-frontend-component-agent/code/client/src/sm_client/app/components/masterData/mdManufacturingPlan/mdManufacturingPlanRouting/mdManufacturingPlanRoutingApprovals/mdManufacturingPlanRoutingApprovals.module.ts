// // // LINT_TAG C8C48B36947AB5B912D81DEF97B50EF95FBE68B01522D51F6DC4CB7386B47C1D
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingApprovalsComponent } from "./mdManufacturingPlanRoutingApprovals.component";
import { mdManufacturingPlanRoutingApprovalsState } from "./mdManufacturingPlanRoutingApprovals.state";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { GenericApprovalModule } from "../../../../common/genericApproval/genericApproval.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      //child modules
      GenericApprovalModule,
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanRoutingApprovalsState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanRoutingApprovalsComponent]
  })

class MdManufacturingPlanRoutingApprovalsModule { }

export { MdManufacturingPlanRoutingApprovalsModule };



