import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlanningApprovalTypeModule } from './General/planningApprovalType/planningApprovalType.module';
import { ProjectToPlanApprovalRelationModule } from './General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module';
import { ProgramToPlanApprovalRelationModule } from './General/programToPlanApprovalRelation/programToPlanApprovalRelation.module';
import { MdManufacturingPlanModule } from './mdManufacturingPlan/mdManufacturingPlan.module';
import { MdWorkOrderModule } from './mdWorkOrder/mdWorkOrder.module';
import { MdRoutingModule } from './mdRouting/mdRouting.module';
import { UIRouterModule } from '@uirouter/angular';
import { masterDataState } from './masterData.state';
import { MasterDataComponent } from './masterData.component';

@NgModule({
  declarations: [MasterDataComponent],
  imports: [
    CommonModule,
    PlanningApprovalTypeModule,
    ProjectToPlanApprovalRelationModule,
    ProgramToPlanApprovalRelationModule,
MdManufacturingPlanModule,
    MdWorkOrderModule,
    MdRoutingModule,
    UIRouterModule.forChild({
      states: [
          masterDataState
      ]
  }),
  ],
})
export class MasterDataModule { }
