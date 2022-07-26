import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlanningApprovalTypeModule } from './General/planningApprovalType/planningApprovalType.module';
import { ProjectToPlanApprovalRelationModule } from './General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PlanningApprovalTypeModule,
    ProjectToPlanApprovalRelationModule,
  ]
})
export class MasterDataModule { }
