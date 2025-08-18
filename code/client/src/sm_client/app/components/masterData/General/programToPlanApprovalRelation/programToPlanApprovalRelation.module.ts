import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ProgramToPlanApprovalRelationQueryModule } from './programToPlanApprovalRelationQuery/programToPlanApprovalRelationQuery.module';
import { ProgramToPlanApprovalRelationListModule } from './programToPlanApprovalRelationList/programToPlanApprovalRelationList.module';
import { ProgramToPlanApprovalRelation }  from './programToPlanApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { programToPlanApprovalRelationState } from ...;
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProgramToPlanApprovalRelationFormViewModule } from "./programToPlanApprovalRelationFormView/programToPlanApprovalRelationFormView.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ProgramToPlanApprovalRelationQueryModule,ProgramToPlanApprovalRelationListModule,
    ProgramToPlanApprovalRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProgramToPlanApprovalRelation ],
  
})
class ProgramToPlanApprovalRelationModule { }

export { ProgramToPlanApprovalRelationModule };
