import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ProgramToNcrApprovalRelationQueryModule } from './programToNcrApprovalRelationQuery/programToNcrApprovalRelationQuery.module';
import { ProgramToNcrApprovalRelationListModule } from './programToNcrApprovalRelationList/programToNcrApprovalRelationList.module';

import { ProgramToNcrApprovalRelation }  from './programToNcrApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { programToNcrApprovalRelationState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { ProgramToNcrApprovalRelationResultModule } from "./programToNcrApprovalRelationResult/programToNcrApprovalRelationResult.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProgramToNcrApprovalRelationQueryModule,
    ProgramToNcrApprovalRelationListModule,
    ProgramToNcrApprovalRelationResultModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProgramToNcrApprovalRelation ],
  
})
class ProgramToNcrApprovalRelationModule { }

export { ProgramToNcrApprovalRelationModule };
