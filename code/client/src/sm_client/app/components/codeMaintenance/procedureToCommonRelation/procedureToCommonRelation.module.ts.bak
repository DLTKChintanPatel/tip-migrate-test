import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ProcedureToCommonRelationQueryModule } from './procedureToCommonRelationQuery/procedureToCommonRelationQuery.module';
import { ProcedureToCommonRelationListModule } from './procedureToCommonRelationList/procedureToCommonRelationList.module';
import { ProcedureToCommonRelationFormViewModule } from './procedureToCommonRelationFormView/procedureToCommonRelationFormView.module';
import { ProcedureToCommonRelation }  from './procedureToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProcedureToCommonRelationQueryModule,
        ProcedureToCommonRelationListModule,
        ProcedureToCommonRelationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProcedureToCommonRelation
    ],
})
class ProcedureToCommonRelationModule { }

export { ProcedureToCommonRelationModule };
