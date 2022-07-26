import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlanningApprovalTypeModule } from './General/planningApprovalType/planningApprovalType.module';
import { ProgramToPlanApprovalRelationModule } from './General/programToPlanApprovalRelation/programToPlanApprovalRelation.module';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PlanningApprovalTypeModule,
    ProgramToPlanApprovalRelationModule,
  ]
})
export class MasterDataModule { }
