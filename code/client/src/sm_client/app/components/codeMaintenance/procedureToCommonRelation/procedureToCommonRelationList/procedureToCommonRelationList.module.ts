import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { procedureToCommonRelationListState } from './procedureToCommonRelationList.state';
import { ProcedureToCommonRelationList } from './procedureToCommonRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    CommonModule,
    FormsModule,
    BrowserModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationListState
      ]
    }),
  ],
  declarations: [ProcedureToCommonRelationList]
})
class ProcedureToCommonRelationListModule { }

export { ProcedureToCommonRelationListModule };
