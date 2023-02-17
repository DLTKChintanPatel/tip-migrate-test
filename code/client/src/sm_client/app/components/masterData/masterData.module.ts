import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlanningApprovalTypeModule } from './General/planningApprovalType/planningApprovalType.module';
import { ProjectToPlanApprovalRelationModule } from './General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module';
import { ProgramToPlanApprovalRelationModule } from './General/programToPlanApprovalRelation/programToPlanApprovalRelation.module';
import { MdManufacturingPlanModule } from './mdManufacturingPlan/mdManufacturingPlan.module';
import { MdWorkOrderModule } from './mdWorkOrder/mdWorkOrder.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PlanningApprovalTypeModule,
    ProjectToPlanApprovalRelationModule,
    ProgramToPlanApprovalRelationModule,
MdManufacturingPlanModule,
    MdWorkOrderModule,
  ]
})
export class MasterDataModule { }
