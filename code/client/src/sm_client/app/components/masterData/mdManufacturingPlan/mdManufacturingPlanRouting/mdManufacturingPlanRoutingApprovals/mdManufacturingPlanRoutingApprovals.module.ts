// // // LINT_TAG C8C48B36947AB5B912D81DEF97B50EF95FBE68B01522D51F6DC4CB7386B47C1D
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingApprovalsComponent } from "./mdManufacturingPlanRoutingApprovals.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanRoutingApprovalsState } from ...;
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { GenericApprovalModule } from "../../../../common/genericApproval/genericApproval.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      //child modules
      GenericApprovalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [MdManufacturingPlanRoutingApprovalsComponent]
  })

class MdManufacturingPlanRoutingApprovalsModule { }

export { MdManufacturingPlanRoutingApprovalsModule };



