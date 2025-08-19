import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
import { MasterDataRoutingModule } from './masterData-routing.module';
import { CommonModule } from '@angular/common';
import { PlanningApprovalTypeModule } from './General/planningApprovalType/planningApprovalType.module';
import { ProjectToPlanApprovalRelationModule } from './General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module';
import { ProgramToPlanApprovalRelationModule } from './General/programToPlanApprovalRelation/programToPlanApprovalRelation.module';
import { MdManufacturingPlanModule } from './mdManufacturingPlan/mdManufacturingPlan.module';
import { MdWorkOrderModule } from './mdWorkOrder/mdWorkOrder.module';
import { MdRoutingModule } from './mdRouting/mdRouting.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
// MIGRATION: State files will be converted to Angular Router routes
// import { masterDataState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        MasterDataRoutingModule
})
export class MasterDataModule { }
