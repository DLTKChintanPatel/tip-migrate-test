'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { WorkOrderStepRelationComponent } from "./workOrderStepRelation.component";
import { WorkOrderStepRelationState } from "./workOrderStepRelation.state";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { WorkOrderStepWorkOrderApprovalModule } from "./workOrderStepWorkOrderApproval/workOrderStepWorkOrderApproval.module";
import { WorkOrderStepSpecificInstructionsModule } from "./workOrderStepSpecificInstructions/workOrderStepSpecificInstructions.module";
import {WorkOrderStepSpecificCriteriaModule } from "./workOrderStepSpecificCriteria/workOrderStepSpecificCriteria.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { AngularSplitModule } from "angular-split";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      AngularSplitModule,
      //child modules
      WorkOrderStepWorkOrderApprovalModule,
      WorkOrderStepSpecificInstructionsModule,
      WorkOrderStepSpecificCriteriaModule,
      TipAttachmentBarModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepRelationState
        ]
      }),
    ],
    declarations: [WorkOrderStepRelationComponent],
  })

class WorkOrderStepRelationModule { }

export { WorkOrderStepRelationModule };