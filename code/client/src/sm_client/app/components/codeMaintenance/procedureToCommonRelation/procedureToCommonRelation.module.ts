import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProcedureToCommonRelationQueryModule } from './procedureToCommonRelationQuery/procedureToCommonRelationQuery.module';
import { ProcedureToCommonRelationListModule } from './procedureToCommonRelationList/procedureToCommonRelationList.module';
import { ProcedureToCommonRelationFormViewModule } from './procedureToCommonRelationFormView/procedureToCommonRelationFormView.module';
import { ProcedureToCommonRelation }  from './procedureToCommonRelation.component';
import { procedureToCommonRelationState } from './procedureToCommonRelation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationState
      ]
    }),
    ProcedureToCommonRelationQueryModule,
    ProcedureToCommonRelationListModule,
    ProcedureToCommonRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcedureToCommonRelation ],
  entryComponents: []
})
class ProcedureToCommonRelationModule { }

export { ProcedureToCommonRelationModule };
