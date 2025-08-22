import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { ProgramToPlanApprovalRelationQueryModule } from './programToPlanApprovalRelationQuery/programToPlanApprovalRelationQuery.module';
import { ProgramToPlanApprovalRelationListModule } from './programToPlanApprovalRelationList/programToPlanApprovalRelationList.module';
import { ProgramToPlanApprovalRelation }  from './programToPlanApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProgramToPlanApprovalRelationQueryModule, ProgramToPlanApprovalRelationListModule,
        ProgramToPlanApprovalRelation,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProgramToPlanApprovalRelation
    ],
})
class ProgramToPlanApprovalRelationModule { }

export { ProgramToPlanApprovalRelationModule };
