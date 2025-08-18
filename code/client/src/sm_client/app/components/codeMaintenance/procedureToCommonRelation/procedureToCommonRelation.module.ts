import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ProcedureToCommonRelationQueryModule } from './procedureToCommonRelationQuery/procedureToCommonRelationQuery.module';
import { ProcedureToCommonRelationListModule } from './procedureToCommonRelationList/procedureToCommonRelationList.module';
import { ProcedureToCommonRelationFormViewModule } from './procedureToCommonRelationFormView/procedureToCommonRelationFormView.module';
import { ProcedureToCommonRelation }  from './procedureToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { procedureToCommonRelationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ProcedureToCommonRelationQueryModule,
    ProcedureToCommonRelationListModule,
    ProcedureToCommonRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcedureToCommonRelation ],
  
})
class ProcedureToCommonRelationModule { }

export { ProcedureToCommonRelationModule };
