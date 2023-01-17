import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { procedureToCommonRelationQueryState } from './procedureToCommonRelationQuery.state';
import { ProcedureToCommonRelationQuery } from './procedureToCommonRelationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProcedureCodeFindFormModule } from "../../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { BrowserModule } from "@angular/platform-browser";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProcedureCodeFindFormModule,
    BrowserModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationQueryState
      ]
    }),
  ],
  declarations: [ProcedureToCommonRelationQuery]
})
class ProcedureToCommonRelationQueryModule { }

export { ProcedureToCommonRelationQueryModule };
