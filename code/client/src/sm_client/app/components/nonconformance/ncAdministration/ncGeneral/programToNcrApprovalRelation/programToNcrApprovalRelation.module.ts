import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProgramToNcrApprovalRelationQueryModule } from './programToNcrApprovalRelationQuery/programToNcrApprovalRelationQuery.module';
import { ProgramToNcrApprovalRelationListModule } from './programToNcrApprovalRelationList/programToNcrApprovalRelationList.module';

import { ProgramToNcrApprovalRelation }  from './programToNcrApprovalRelation.component';
import { programToNcrApprovalRelationState } from './programToNcrApprovalRelation.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { ProgramToNcrApprovalRelationResultModule } from "./programToNcrApprovalRelationResult/programToNcrApprovalRelationResult.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        programToNcrApprovalRelationState
      ]
    }),
    ProgramToNcrApprovalRelationQueryModule,
    ProgramToNcrApprovalRelationListModule,
    ProgramToNcrApprovalRelationResultModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProgramToNcrApprovalRelation ],
  entryComponents: []
})
class ProgramToNcrApprovalRelationModule { }

export { ProgramToNcrApprovalRelationModule };
