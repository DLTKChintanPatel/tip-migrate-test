import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { procedureCodeQueryState } from './procedureCodeQuery.state';
import { ProcedureCodeQuery } from './procedureCodeQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        procedureCodeQueryState
      ]
    }),
  ],
  declarations: [ProcedureCodeQuery]
})
class ProcedureCodeQueryModule { }

export { ProcedureCodeQueryModule };
